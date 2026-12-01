#!/usr/bin/env python3
"""Verify the dataset and assemble dist/ for GitHub Pages.

Reads manifest.csv and images/, checks every published frame, writes a
gallery catalog, and generates small JPEG thumbnails. The default mode
refuses to build unless all 168 curated images are present and match
the manifest. --partial is only for a local preview before every file
has arrived.
"""

from __future__ import annotations

import argparse
import csv
import hashlib
import json
import os
import re
import shutil
import sys
from collections import Counter, defaultdict
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
EXPECTED_COUNT = 235
EXPECTED_AUGMENTED = 1175
EXPECTED_CANDIDATES = 352
AUGMENTED_COLUMNS = [
    "filename",
    "source_filename",
    "source_sha256",
    "source_url",
    "augmentation",
    "width",
    "height",
    "sha256",
]
OP_RULES = (
    ("hflip", "hflip"),
    ("rotate", "rotate"),
    ("crop_zoom", "crop_zoom"),
    ("scale_translate", "scale_translate"),
    ("photometric", "photometric"),
    ("gaussian_blur", "blur"),
    ("unsharp", "sharpen"),
    ("sensor_noise", "noise"),
    ("thermal_invert", "invert"),
)
PALETTES = {
    "grayscale OGI",
    "false-color OGI (ironbow/rainbow)",
}
REQUIRED_COLUMNS = [
    "filename",
    "source_url",
    "source_name",
    "license",
    "width",
    "height",
    "sha256",
    "kind",
    "palette",
    "flag",
]
TITLE_PREFIX = "Earthworks YouTube OGI video (FLIR GF320, MWIR): "
THUMB_WIDTH = 240
SITE_FILES = ("index.html", "styles.css", "app.js", "favicon.svg")


def die(message: str) -> None:
    print(f"error: {message}", file=sys.stderr)
    raise SystemExit(1)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as handle:
        for chunk in iter(lambda: handle.read(1 << 20), b""):
            digest.update(chunk)
    return digest.hexdigest()


def short_title(source_name: str) -> str:
    title = source_name
    if title.startswith(TITLE_PREFIX):
        title = title[len(TITLE_PREFIX) :]
    title = re.sub(r"\s*\[uploaded \d+\]\s*$", "", title).strip()
    return title


def video_id_from_url(url: str) -> str:
    match = re.search(r"[?&]v=([^&#]+)", url)
    if not match:
        die(f"source URL has no video id: {url}")
    return match.group(1)


def timestamp_seconds(url: str) -> int:
    match = re.search(r"[?&]t=(\d+)", url)
    if not match:
        die(f"source URL has no timestamp: {url}")
    return int(match.group(1))


def load_rows(manifest_path: Path) -> list[dict[str, str]]:
    if not manifest_path.is_file():
        die(f"manifest not found: {manifest_path}")
    with manifest_path.open(newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames is None:
            die("manifest.csv has no header")
        missing = [name for name in REQUIRED_COLUMNS if name not in reader.fieldnames]
        if missing:
            die(f"manifest.csv is missing columns: {', '.join(missing)}")
        rows = list(reader)
    if not rows:
        die("manifest.csv has no rows")
    return rows


def is_main_row(row: dict[str, str]) -> bool:
    return (
        row["flag"].strip() == ""
        and row["filename"].startswith("images/")
        and "CC BY 3.0" in row["license"]
        and "Earthworks" in row["license"]
        and row["kind"] == "video_frame"
    )


def parse_ops(text: str) -> list[str]:
    ops = [label for needle, label in OP_RULES if needle in text]
    if "colormap(ironbow)" in text:
        ops.append("ironbow")
    if "colormap(rainbow)" in text:
        ops.append("rainbow")
    return ops


def display_palette(source_palette: str, augmentation: str) -> str:
    if "colormap(ironbow)" in augmentation:
        return "ironbow"
    if "colormap(rainbow)" in augmentation:
        return "rainbow"
    if "thermal_invert" in augmentation:
        return "black-hot"
    if source_palette.startswith("false-color"):
        return "false-color"
    return "grayscale"


def make_thumb(job: tuple[Path, Path]) -> None:
    source, dest = job
    with Image.open(source) as image:
        image = image.convert("RGB")
        width, height = image.size
        if width > THUMB_WIDTH:
            scaled_height = max(1, round(height * THUMB_WIDTH / width))
            image = image.resize((THUMB_WIDTH, scaled_height), Image.Resampling.LANCZOS)
        dest.parent.mkdir(parents=True, exist_ok=True)
        image.save(dest, "JPEG", quality=70, optimize=True, progressive=True)


def load_augmented(real_by_file: dict[str, dict], partial: bool) -> list[dict]:
    manifest_path = ROOT / "augmented" / "manifest.csv"
    images_dir = ROOT / "augmented" / "images"
    if not manifest_path.is_file() or not images_dir.is_dir():
        if partial:
            print("augmented set not present; skipping")
            return []
        die("augmented/manifest.csv and augmented/images/ are required")

    with manifest_path.open(newline="", encoding="utf-8-sig") as handle:
        reader = csv.DictReader(handle)
        if reader.fieldnames is None:
            die("augmented/manifest.csv has no header")
        missing = [name for name in AUGMENTED_COLUMNS if name not in reader.fieldnames]
        if missing:
            die(f"augmented/manifest.csv is missing columns: {', '.join(missing)}")
        rows = list(reader)
    if not partial and len(rows) != EXPECTED_AUGMENTED:
        die(f"expected {EXPECTED_AUGMENTED} augmented rows, found {len(rows)}")

    prepared: list[dict] = []
    seen_files: set[str] = set()
    seen_sha: set[str] = {item["sha256"] for item in real_by_file.values()}
    per_origin: Counter[str] = Counter()

    for row in rows:
        filename = row["filename"].replace("\\", "/")
        file_name = Path(filename).name
        if filename != f"images/{file_name}":
            die(f"augmented filename must be images/<name>.jpg, got {filename}")
        match = re.fullmatch(r"(ew_.+_t\d+s)_aug\d+\.jpg", file_name)
        if not match:
            die(f"unexpected augmented name: {file_name}")
        if file_name in seen_files:
            die(f"duplicate augmented filename: {file_name}")
        seen_files.add(file_name)
        origin = f"{match.group(1)}.jpg"
        real = real_by_file.get(origin)
        if real is None:
            die(f"{file_name} does not match a real frame ({origin})")
        source_name = row["source_filename"].replace("\\", "/")
        if source_name != f"images/{origin}":
            die(f"{file_name} source_filename is {source_name}, expected images/{origin}")
        if row["source_sha256"].strip().lower() != real["sha256"]:
            die(f"{file_name} source_sha256 does not match {origin}")
        if row["source_url"].strip() != real["source_url"]:
            die(f"{file_name} source_url does not match {origin}")

        try:
            width = int(row["width"])
            height = int(row["height"])
        except ValueError:
            die(f"{file_name} has non-integer dimensions")
        sha = row["sha256"].strip().lower()
        if not re.fullmatch(r"[0-9a-f]{64}", sha):
            die(f"{file_name} has an invalid sha256")
        if sha in seen_sha:
            die(f"duplicate sha256 for {file_name}")
        seen_sha.add(sha)

        path = images_dir / file_name
        if not path.is_file():
            if partial:
                continue
            die(f"missing augmented image: {path}")
        if sha256_file(path) != sha:
            die(f"sha256 mismatch for augmented {file_name}")
        with Image.open(path) as image:
            if image.format != "JPEG":
                die(f"{file_name} is not a JPEG")
            if image.size != (width, height):
                die(
                    f"{file_name} is {image.size[0]}x{image.size[1]}, "
                    f"manifest says {width}x{height}"
                )

        augmentation = row["augmentation"].strip()
        per_origin[origin] += 1
        prepared.append(
            {
                "file": file_name,
                "subset": "augmented",
                "origin": origin,
                "w": width,
                "h": height,
                "palette": display_palette(real["_raw_palette"], augmentation),
                "video": real["video"],
                "title": real["title"],
                "source_name": real["source_name"],
                "source_url": real["source_url"],
                "t": real["t"],
                "sha256": sha,
                "ops": parse_ops(augmentation),
                "aug": augmentation,
                "_path": path,
            }
        )

    if not partial:
        short = [origin for origin, count in per_origin.items() if count != 5]
        missing_origins = [name for name in real_by_file if per_origin[name] == 0]
        if short or missing_origins or len(prepared) != EXPECTED_AUGMENTED:
            die(
                "each real frame needs exactly 5 augmentations "
                f"({len(prepared)} files, {len(missing_origins)} frames with none)"
            )
        on_disk = {path.name for path in images_dir.glob("*.jpg")}
        extra = sorted(on_disk - seen_files)
        if extra:
            die("augmented/images has files that are not in the manifest: " + ", ".join(extra[:8]))
    return prepared


def load_candidates(real_names: set[str], partial: bool) -> list[dict]:
    manifest_path = ROOT / "candidates" / "manifest.csv"
    images_dir = ROOT / "candidates" / "images"
    if not manifest_path.is_file() or not images_dir.is_dir():
        if partial:
            print("candidates not present; skipping")
            return []
        die("candidates/manifest.csv and candidates/images/ are required")
    rows = load_rows(manifest_path)
    if not partial and len(rows) != EXPECTED_CANDIDATES:
        die(f"expected {EXPECTED_CANDIDATES} candidate rows, found {len(rows)}")
    prepared: list[dict] = []
    seen: set[str] = set()
    for row in rows:
        if not is_main_row(row):
            die(f"candidate row is not a CC BY video frame: {row.get('filename')}")
        filename = row["filename"].replace("\\", "/")
        file_name = Path(filename).name
        if filename != f"images/{file_name}":
            die(f"candidate filename must be images/<name>.jpg, got {filename}")
        if file_name in seen:
            die(f"duplicate candidate filename: {file_name}")
        seen.add(file_name)
        palette = row["palette"].strip()
        if palette not in PALETTES:
            die(f"{file_name} has unknown palette {palette!r}")
        width = int(row["width"])
        height = int(row["height"])
        sha = row["sha256"].strip().lower()
        video = video_id_from_url(row["source_url"].strip())
        seconds = timestamp_seconds(row["source_url"].strip())
        name_match = re.fullmatch(r"ew_(.+)_t(\d+)s\.jpg", file_name)
        if name_match is None or name_match.group(1) != video or int(name_match.group(2)) != seconds:
            die(f"{file_name} does not match its source URL {row['source_url']}")
        path = images_dir / file_name
        if not path.is_file():
            if partial:
                continue
            die(f"missing candidate image: {path}")
        if sha256_file(path) != sha:
            die(f"sha256 mismatch for candidate {file_name}")
        with Image.open(path) as image:
            if image.format != "JPEG" or image.size != (width, height):
                die(f"{file_name} does not match its declared JPEG size")
        prepared.append(
            {
                "file": file_name,
                "subset": "candidate",
                "origin": file_name,
                "w": width,
                "h": height,
                "palette": display_palette(palette, ""),
                "video": video,
                "title": short_title(row["source_name"].strip()),
                "source_name": row["source_name"].strip(),
                "source_url": row["source_url"].strip(),
                "t": seconds,
                "sha256": sha,
                "ops": [],
                "aug": "",
                "similarity": row.get("similarity", "").strip(),
                "prob": row.get("classifier_prob", "").strip(),
                "group": row.get("group", "").strip(),
                "_path": path,
                "_raw_palette": palette,
            }
        )
    if not partial and len(prepared) != EXPECTED_CANDIDATES:
        die(f"expected {EXPECTED_CANDIDATES} candidate files, verified {len(prepared)}")
    return prepared


PALETTE_IDS = ["grayscale", "false-color", "black-hot", "ironbow", "rainbow"]
OP_IDS = [
    "hflip",
    "rotate",
    "crop_zoom",
    "scale_translate",
    "photometric",
    "blur",
    "sharpen",
    "noise",
    "invert",
    "ironbow",
    "rainbow",
]


def pack_catalog(prepared: list[dict]) -> dict:
    """Compact catalog: source strings live once, each image is a short row."""
    sources: list[list] = []
    source_index: dict[str, int] = {}
    for item in prepared:
        video = item["video"]
        if video not in source_index:
            source_index[video] = len(sources)
            sources.append([video, item["title"], item["source_name"], item["source_url"]])
    file_index = {(item["subset"], item["file"]): index for index, item in enumerate(prepared)}
    rows = []
    for item in prepared:
        mask = 0
        for bit, op in enumerate(OP_IDS):
            if op in item["ops"]:
                mask |= 1 << bit
        subset_code = {"real": 0, "augmented": 1, "candidate": 2}[item["subset"]]
        rows.append(
            [
                item["file"],
                subset_code,
                file_index[("real" if item["subset"] == "augmented" else item["subset"], item["origin"])],
                item["w"],
                item["h"],
                PALETTE_IDS.index(item["palette"]),
                source_index[item["video"]],
                item["t"],
                mask,
                item["sha256"],
                item.get("similarity", ""),
                item.get("prob", ""),
                item.get("group", ""),
                1 if item.get("promoted") else 0,
            ]
        )
    return {
        "n": len(rows),
        "real": sum(item["subset"] == "real" for item in prepared),
        "aug": sum(item["subset"] == "augmented" for item in prepared),
        "candidates": sum(item["subset"] == "candidate" for item in prepared),
        "pal": PALETTE_IDS,
        "ops": OP_IDS,
        "sources": sources,
        "items": rows,
    }


def stamp_asset_version(dist: Path) -> str:
    """Point HTML at CSS, JS, and the catalog with one shared version query."""
    digest = hashlib.sha256()
    for name in ("app.js", "styles.css", "manifest.json"):
        digest.update((dist / name).read_bytes())
    token = digest.hexdigest()[:12]
    html_path = dist / "index.html"
    html = html_path.read_text(encoding="utf-8")
    if "__ASSET_VERSION__" not in html:
        die("index.html is missing the __ASSET_VERSION__ placeholder")
    html_path.write_text(html.replace("__ASSET_VERSION__", token), encoding="utf-8")
    return token


def build(manifest_path: Path, images_dir: Path, partial: bool) -> None:
    rows = load_rows(manifest_path)
    rejected = [row["filename"] for row in rows if not is_main_row(row)]
    if rejected and not partial:
        die(
            f"manifest.csv has {len(rejected)} rows that are not published "
            "main-set images (non-empty flag, unverified license, or a path "
            "outside images/)"
        )
    main_rows = [row for row in rows if is_main_row(row)]
    if not partial and len(main_rows) != EXPECTED_COUNT:
        die(f"expected {EXPECTED_COUNT} main-set rows, found {len(main_rows)}")

    if not images_dir.is_dir():
        die(f"images directory not found: {images_dir}")

    extras = sorted(
        path.name
        for path in images_dir.iterdir()
        if path.is_file() and path.suffix.lower() not in {".jpg", ".jpeg"}
    )
    if extras and not partial:
        die(f"unexpected files in images/: {', '.join(extras[:8])}")

    titles_for_video: dict[str, set[str]] = defaultdict(set)
    prepared: list[dict] = []
    seen_files: set[str] = set()
    seen_sha: set[str] = set()

    for row in main_rows:
        filename = row["filename"].replace("\\", "/")
        file_name = Path(filename).name
        if filename != f"images/{file_name}":
            die(f"filename must be images/<name>.jpg, got {filename}")
        if not re.fullmatch(r"ew_.+_t\d+s\.jpg", file_name):
            die(f"unexpected image name: {file_name}")
        if file_name in seen_files:
            die(f"duplicate filename: {file_name}")
        seen_files.add(file_name)

        palette = row["palette"].strip()
        if palette not in PALETTES:
            die(f"{file_name} has unknown palette {palette!r}")

        try:
            width = int(row["width"])
            height = int(row["height"])
        except ValueError:
            die(f"{file_name} has non-integer dimensions")
        if width < 1 or height < 1:
            die(f"{file_name} has invalid dimensions")

        sha = row["sha256"].strip().lower()
        if not re.fullmatch(r"[0-9a-f]{64}", sha):
            die(f"{file_name} has an invalid sha256")
        if sha in seen_sha:
            die(f"duplicate sha256 for {file_name}")
        seen_sha.add(sha)

        video = video_id_from_url(row["source_url"].strip())
        seconds = timestamp_seconds(row["source_url"].strip())
        name_match = re.fullmatch(r"ew_(.+)_t(\d+)s\.jpg", file_name)
        assert name_match is not None
        if name_match.group(1) != video or int(name_match.group(2)) != seconds:
            die(f"{file_name} does not match its source URL {row['source_url']}")

        title = short_title(row["source_name"].strip())
        if not title:
            die(f"{file_name} has an empty source title")
        titles_for_video[title].add(video)

        path = images_dir / file_name
        if not path.is_file():
            if partial:
                continue
            die(f"missing image file: {path}")

        actual_sha = sha256_file(path)
        if actual_sha != sha:
            die(f"sha256 mismatch for {file_name}")
        with Image.open(path) as image:
            if image.format != "JPEG":
                die(f"{file_name} is not a JPEG")
            if image.size != (width, height):
                die(
                    f"{file_name} is {image.size[0]}x{image.size[1]}, "
                    f"manifest says {width}x{height}"
                )

        prepared.append(
            {
                "file": file_name,
                "subset": "real",
                "origin": file_name,
                "w": width,
                "h": height,
                "palette": display_palette(palette, ""),
                "video": video,
                "title": title,
                "source_name": row["source_name"].strip(),
                "source_url": row["source_url"].strip(),
                "t": seconds,
                "sha256": sha,
                "ops": [],
                "aug": "",
                "_path": path,
                "_raw_palette": palette,
            }
        )

    if not prepared:
        die("no images available to publish")
    if not partial and len(prepared) != EXPECTED_COUNT:
        die(f"expected {EXPECTED_COUNT} image files, verified {len(prepared)}")

    on_disk = {path.name for path in images_dir.glob("*.jpg")}
    expected_names = {item["file"] for item in prepared}
    extra_images = sorted(on_disk - expected_names)
    if extra_images and not partial:
        die(
            "images/ has files that are not in the published manifest: "
            + ", ".join(extra_images[:8])
        )

    for item in prepared:
        if len(titles_for_video[item["title"]]) > 1:
            item["title"] = f"{item['title']} [{item['video']}]"
    real_by_file = {item["file"]: item for item in prepared}
    prepared.extend(load_augmented(real_by_file, partial))
    prepared.extend(load_candidates(set(real_by_file), partial))
    real_files = set(real_by_file)
    for item in prepared:
        item["promoted"] = item["subset"] == "candidate" and item["file"] in real_files
    subset_order = {"real": 0, "augmented": 1, "candidate": 2}
    prepared.sort(
        key=lambda item: (
            item["title"].casefold(),
            item["t"],
            subset_order[item["subset"]],
            item["file"],
        )
    )

    dist = ROOT / "dist"
    if dist.exists():
        shutil.rmtree(dist)
    (dist / "images").mkdir(parents=True)
    (dist / "thumbs").mkdir(parents=True)
    (dist / "augmented" / "images").mkdir(parents=True)
    (dist / "augmented" / "thumbs").mkdir(parents=True)
    (dist / "candidates" / "images").mkdir(parents=True)
    (dist / "candidates" / "thumbs").mkdir(parents=True)

    site = ROOT / "site"
    for name in SITE_FILES:
        source = site / name
        if not source.is_file():
            die(f"missing site file: {source}")
        shutil.copy2(source, dist / name)
    (dist / ".nojekyll").write_text("", encoding="utf-8")

    # Ship the manifest the gallery was built from when it is already the
    # published main set. A partial preview points at a larger working csv,
    # so write only the rows that were actually verified.
    if not partial and not rejected:
        shutil.copy2(manifest_path, dist / "manifest.csv")
    else:
        write_manifest(dist / "manifest.csv", [item for item in prepared if item["subset"] == "real"])

    print(f"copying {len(prepared)} images")
    for item in prepared:
        folder = {"real": "images", "augmented": "augmented/images", "candidate": "candidates/images"}[
            item["subset"]
        ]
        shutil.copy2(item["_path"], dist / folder / item["file"])

    jobs = []
    for item in prepared:
        thumb_dir = {"real": "thumbs", "augmented": "augmented/thumbs", "candidate": "candidates/thumbs"}[
            item["subset"]
        ]
        jobs.append((item["_path"], dist / thumb_dir / item["file"]))
    workers = min(8, os.cpu_count() or 1)
    print(f"generating {len(jobs)} thumbnails")
    with ThreadPoolExecutor(max_workers=workers) as pool:
        list(pool.map(make_thumb, jobs))

    real_count = sum(item["subset"] == "real" for item in prepared)
    augmented_count = sum(item["subset"] == "augmented" for item in prepared)
    payload = pack_catalog(prepared)
    encoded = json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
    (dist / "manifest.json").write_text(encoded, encoding="utf-8")
    print(f"catalog json bytes: {len(encoded.encode('utf-8'))}")
    print(f"asset version: {stamp_asset_version(dist)}")

    counts = Counter(item["palette"] for item in prepared)
    videos = len({item["video"] for item in prepared})
    image_bytes = sum(item["_path"].stat().st_size for item in prepared)
    thumb_bytes = sum(job[1].stat().st_size for job in jobs)
    print(f"images: {len(prepared)}")
    print(f"real: {real_count}")
    print(f"augmented: {augmented_count}")
    print(f"candidates: {sum(item['subset'] == 'candidate' for item in prepared)}")
    print(f"videos: {videos}")
    for palette, count in sorted(counts.items()):
        print(f"palette {palette}: {count}")
    print(f"image bytes: {image_bytes}")
    print(f"thumb bytes: {thumb_bytes}")
    if partial:
        print("partial preview only; this build is not the published dataset")
    else:
        print(f"wrote {dist}")


def write_manifest(path: Path, prepared: list[dict]) -> None:
    rows = sorted(prepared, key=lambda item: item["file"])
    with path.open("w", newline="", encoding="utf-8") as handle:
        writer = csv.DictWriter(handle, fieldnames=REQUIRED_COLUMNS)
        writer.writeheader()
        for item in rows:
            writer.writerow(
                {
                    "filename": f"images/{item['file']}",
                    "source_url": item["source_url"],
                    "source_name": item["source_name"],
                    "license": "CC BY 3.0 (YouTube Creative Commons Attribution; attribution: Earthworks)",
                    "width": item["w"],
                    "height": item["h"],
                    "sha256": item["sha256"],
                    "kind": "video_frame",
                    "palette": item["palette"],
                    "flag": "",
                }
            )


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--manifest", type=Path, default=ROOT / "manifest.csv")
    parser.add_argument("--images", type=Path, default=ROOT / "images")
    parser.add_argument(
        "--partial",
        action="store_true",
        help="build whatever main-set files are already on disk (local preview)",
    )
    args = parser.parse_args()
    build(args.manifest, args.images, args.partial)


if __name__ == "__main__":
    main()
