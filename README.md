# Thermal tanks dataset

2,002 thermal images of oil and gas storage tanks, filmed with a FLIR GF320 optical gas imaging (OGI) camera. The frames come from Earthworks videos released under Creative Commons Attribution 3.0.

**Browse the gallery:** https://osperity-inc.github.io/thermal-tanks-dataset/

## License and attribution

[Creative Commons Attribution 3.0 Unported (CC BY 3.0)](https://creativecommons.org/licenses/by/3.0/). Copyright [Earthworks](https://earthworks.org/).

You may share and adapt the images, including commercially, if you give appropriate credit and do not imply that Earthworks endorses you or your use.

Recommended attribution for one image:

> Thermal image by Earthworks, from “&lt;source_name&gt;” (&lt;source_url&gt;), licensed under CC BY 3.0.

`manifest.csv` has the video title (`source_name`) and the timestamped YouTube link (`source_url`) for every file. See [LICENSE](LICENSE).

## Counts

| | |
|---|---|
| Images | 2,002 JPEG frames in `images/` |
| Grayscale | 1,830 white-hot mid-wave OGI frames |
| False color | 172 ironbow / rainbow OGI frames |
| Source videos | 367 Earthworks YouTube videos |
| Camera | FLIR GF320 (mid-wave infrared optical gas imaging) |
| Size | 70.6 MB across `images/` (about 470–850 px wide and 200–480 px tall) |
| Upload years | 2011–2021 |
| License | CC BY 3.0, attribution Earthworks, on every image |

There are no bounding boxes or other detection labels. `manifest.csv` is provenance: where the frame came from, its license, its pixel size, and a SHA-256.

## What the frames show

Vertical steel tanks, tank batteries, terminals, and well-site tank batteries, day and night. Many frames include a gas plume, because the videos were shot to document emissions. The FLIR on-screen overlay (spot temperature, date, GPS, crosshair) is part of the image, and a thin Earthworks mark is often on the right edge.

Grayscale frames are white-hot. The false-color frames are the same kind of OGI footage with the camera’s ironbow or rainbow palette turned on.

## How the images were collected

The frames were sampled from Earthworks optical gas imaging videos that YouTube lists under the Creative Commons Attribution license. Each video contributed at most 15 frames. Near-duplicates were removed with perceptual hashing (pHash distance at least 12 within a video and at least 8 across the set). Title cards, ordinary visible-light shots, and high-sensitivity differenced frames were left out. False-color thermal frames that an early color filter had dropped were reviewed again and kept when they were still OGI, not daylight photography.

Every image in this repository was checked by eye. Only frames with a verified CC BY 3.0 license are included. Frames whose YouTube license was not Creative Commons, and still images whose license could not be verified, were not published.

## manifest.csv

One row per image.

| Column | Meaning |
|---|---|
| `filename` | Path under this repository, `images/<name>.jpg` |
| `source_url` | Earthworks YouTube video, opened at the frame’s timestamp |
| `source_name` | Video title used for attribution |
| `license` | `CC BY 3.0 (YouTube Creative Commons Attribution; attribution: Earthworks)` |
| `width`, `height` | Pixel size |
| `sha256` | SHA-256 of the JPEG bytes |
| `kind` | `video_frame` |
| `palette` | `grayscale OGI` or `false-color OGI (ironbow/rainbow)` |
| `flag` | Empty for every published image |

Filenames look like `ew_<youtube id>_t<seconds>s.jpg`.

## Gallery

The site is static. GitHub Actions builds it and deploys it to GitHub Pages (`.github/workflows/pages.yml`). The build checks the manifest against the files, writes `manifest.json`, and makes 400 px thumbnails so the grid can lazy-load.

To preview locally:

```bash
python3 -m venv .venv
.venv/bin/pip install pillow
.venv/bin/python scripts/build_site.py
python3 -m http.server -d dist 8000
```

Then open http://127.0.0.1:8000/ . The page can filter by palette and source video, search by filename, and open a frame with its metadata and the timestamped source video.

## Layout

```
images/          2,002 JPEG frames
manifest.csv     one row per frame
LICENSE          CC BY 3.0 attribution terms
site/            gallery source (HTML, CSS, JS)
scripts/build_site.py
.github/workflows/pages.yml
```

Thumbnails are produced in CI and are not part of the dataset.
