const PAGE_SIZE = 96;

const numberFormat = new Intl.NumberFormat("en-US");

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const more = document.getElementById("more");
const countEl = document.getElementById("count");
const clearBtn = document.getElementById("clear");
const qInput = document.getElementById("q");
const videoSelect = document.getElementById("video");
const groupInput = document.getElementById("group");
const dialog = document.getElementById("lightbox");
const panel = document.getElementById("filters-panel");
const filterToggle = document.getElementById("filter-toggle");
const filterClose = document.getElementById("filter-close");
const filterBackdrop = document.getElementById("filter-backdrop");
const lbImage = document.getElementById("lb-image");
const lbTitle = document.getElementById("lb-title");
const lbSource = document.getElementById("lb-source");
const lbLink = document.getElementById("lb-link");
const lbOriginal = document.getElementById("lb-original");
const lbBadge = document.getElementById("lb-badge");
const lbPosition = document.getElementById("lb-position");
const lbPalette = document.getElementById("lb-palette");
const lbOpsRow = document.getElementById("lb-ops-row");
const lbOps = document.getElementById("lb-ops");
const lbSize = document.getElementById("lb-size");
const lbSha = document.getElementById("lb-sha");
const lbVideo = document.getElementById("lb-video");
const lbReview = document.getElementById("lb-review");
const lbReviewRow = document.getElementById("lb-review-row");
const lbLicense = document.getElementById("lb-license");
const prevBtn = document.getElementById("lb-prev");
const nextBtn = document.getElementById("lb-next");
const copyBtn = document.getElementById("lb-copy");
const subsetButtons = [...document.querySelectorAll("#subset button")];
const paletteButtons = [...document.querySelectorAll("#palette button")];
const opButtons = [...document.querySelectorAll("#ops button")];

const state = {
  images: [],
  byFile: new Map(),
  visible: [],
  cursor: 0,
  q: "",
  subset: "all",
  palette: "",
  ops: new Set(),
  video: "",
  group: false,
  index: -1,
  palettes: [],
  opNames: [],
};

function paletteLabel(palette) {
  if (palette === "false-color") return "False color";
  if (palette === "black-hot") return "Black-hot";
  if (!palette) return palette;
  return palette.charAt(0).toUpperCase() + palette.slice(1);
}

function formatTime(totalSeconds) {
  const seconds = Number(totalSeconds) || 0;
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function safeYoutube(value) {
  let url;
  try {
    url = new URL(value);
  } catch {
    return null;
  }
  if (url.protocol !== "https:") return null;
  if (url.hostname !== "www.youtube.com" && url.hostname !== "youtube.com") return null;
  return url.href;
}

function assetUrl(item, kind) {
  const prefix = { real: "", augmented: "augmented/", candidate: "candidates/" }[item.subset] || "";
  return `${prefix}${kind}/${encodeURIComponent(item.file)}`;
}

function passesSubset(item, subset) {
  if (subset === "all") return item.subset !== "candidate";
  if (subset === "candidates") return item.subset === "candidate";
  return item.subset === subset;
}

const selectedKey = "tt-candidate-hashes";
const selected = new Set();

function loadSelected() {
  try {
    const stored = JSON.parse(localStorage.getItem(selectedKey) || "[]");
    if (Array.isArray(stored)) stored.forEach((hash) => selected.add(hash));
  } catch {
    selected.clear();
  }
}

function saveSelected() {
  localStorage.setItem(selectedKey, JSON.stringify([...selected]));
  updateSelectionButton();
}

function hydrate(data) {
  state.palettes = data.pal;
  state.opNames = data.ops;
  const sources = data.sources.map(([video, title, name, url]) => ({ video, title, name, url }));
  const images = data.items.map((row) => {
    const [file, subsetCode, , width, height, paletteIndex, sourceIndex, time, mask, sha] = row;
    const ops = [];
    for (let bit = 0; bit < state.opNames.length; bit += 1) {
      if (mask & (1 << bit)) ops.push(state.opNames[bit]);
    }
    const source = sources[sourceIndex];
    return {
      file,
      subset: ["real", "augmented", "candidate"][subsetCode] || "real",
      similarity: row[10] || "",
      prob: row[11] || "",
      group: row[12] || "",
      promoted: row[13] === 1,
      w: width,
      h: height,
      palette: state.palettes[paletteIndex],
      video: source.video,
      title: source.title,
      sourceName: source.name,
      sourceUrl: source.url,
      t: time,
      ops,
      sha,
      origin: "",
    };
  });
  data.items.forEach((row, index) => {
    images[index].origin = images[row[2]].file;
  });
  return images;
}

function matchesIgnoring(item, ignore) {
  if (ignore !== "subset" && !passesSubset(item, state.subset)) return false;
  if (ignore !== "palette" && state.palette && item.palette !== state.palette) return false;
  if (ignore !== "video" && state.video && item.video !== state.video) return false;
  if (ignore !== "ops" && state.ops.size > 0 && !item.ops.some((op) => state.ops.has(op))) return false;
  if (ignore !== "q" && state.q && !item.file.toLowerCase().includes(state.q)) return false;
  return true;
}

function matches(item) {
  return matchesIgnoring(item, "");
}

function readUrl() {
  const params = new URLSearchParams(location.search);
  state.q = (params.get("q") || "").trim().toLowerCase();
  const subset = params.get("subset") || "all";
  state.subset = subset === "real" || subset === "augmented" || subset === "candidates" ? subset : "all";
  const palette = params.get("palette") || "";
  state.palette = state.palettes.includes(palette) ? palette : "";
  state.ops = new Set(
    (params.get("ops") || "")
      .split(",")
      .map((op) => op.trim())
      .filter((op) => state.opNames.includes(op)),
  );
  state.video = params.get("video") || "";
  state.group = params.get("group") === "1";
}

function writeUrl() {
  const params = new URLSearchParams();
  if (state.subset !== "all") params.set("subset", state.subset);
  if (state.q) params.set("q", state.q);
  if (state.palette) params.set("palette", state.palette);
  if (state.ops.size) params.set("ops", [...state.ops].sort().join(","));
  if (state.video) params.set("video", state.video);
  if (state.group) params.set("group", "1");
  if (state.index >= 0 && state.visible[state.index]) params.set("image", state.visible[state.index].file);
  const query = params.toString();
  history.replaceState(null, "", query ? `${location.pathname}?${query}` : location.pathname);
}

function syncControls() {
  qInput.value = state.q;
  groupInput.checked = state.group;
  const knownVideo = [...videoSelect.options].some((option) => option.value === state.video);
  videoSelect.value = knownVideo ? state.video : "";
  if (!knownVideo) state.video = "";
  for (const button of subsetButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.subset === state.subset));
  }
  for (const button of paletteButtons) {
    button.setAttribute("aria-pressed", String((button.dataset.palette || "") === state.palette));
  }
  for (const button of opButtons) {
    button.setAttribute("aria-pressed", String(state.ops.has(button.dataset.op)));
  }
}

function countWhere(predicate) {
  let count = 0;
  for (const item of state.images) if (predicate(item)) count += 1;
  return count;
}

function updateFacetCounts() {
  for (const node of document.querySelectorAll("[data-for='subset']")) {
    const value = node.dataset.value;
    node.textContent = numberFormat.format(
      countWhere((item) => passesSubset(item, value) && matchesIgnoring(item, "subset")),
    );
  }
  for (const node of document.querySelectorAll("[data-for='palette']")) {
    const value = node.dataset.value;
    node.textContent = numberFormat.format(
      countWhere((item) => (value === "" || item.palette === value) && matchesIgnoring(item, "palette")),
    );
  }
  for (const node of document.querySelectorAll("[data-for='op']")) {
    const value = node.dataset.value;
    node.textContent = numberFormat.format(
      countWhere((item) => item.ops.includes(value) && matchesIgnoring(item, "ops")),
    );
  }
  const videoCounts = new Map();
  let videoTotal = 0;
  for (const item of state.images) {
    if (!matchesIgnoring(item, "video")) continue;
    videoTotal += 1;
    videoCounts.set(item.video, (videoCounts.get(item.video) || 0) + 1);
  }
  for (const option of videoSelect.options) {
    const title = option.dataset.title || "All source videos";
    const count = option.value ? videoCounts.get(option.value) || 0 : videoTotal;
    option.hidden = Boolean(option.value) && count === 0;
    option.textContent = `${title} (${numberFormat.format(count)})`;
  }
  if (state.video && [...videoSelect.options].some((option) => option.value === state.video && option.hidden)) {
    state.video = "";
    videoSelect.value = "";
  }
}

function updateCount() {
  const universe = state.images.filter((item) => passesSubset(item, state.subset)).length;
  countEl.textContent = `Showing ${numberFormat.format(state.visible.length)} of ${numberFormat.format(universe)}`;
  clearBtn.hidden = !(state.q || state.palette || state.video || state.subset !== "all" || state.ops.size);
  updateSelectionButton();
}

function shortHash(value) {
  return value ? `${value.slice(0, 8)}…` : "";
}

function updateSelectionButton() {
  const button = document.getElementById("copy-selected");
  const count = selected.size;
  button.hidden = count === 0 && state.subset !== "candidates";
  button.textContent = count ? `Copy selected hashes (${count})` : "Copy selected hashes";
}

function renderCard(item, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card";
  button.dataset.index = String(index);
  const kind = item.subset === "candidate" && item.promoted ? "Approved" : item.subset === "candidate" ? "Candidate" : item.subset === "augmented" ? "Augmented" : "Real";
  button.setAttribute("aria-label", `${kind} ${item.file}, ${paletteLabel(item.palette)}, ${formatTime(item.t)}`);

  const thumb = document.createElement("span");
  thumb.className = "thumb";
  thumb.style.setProperty("--ratio", `${item.w} / ${item.h}`);
  const badge = document.createElement("span");
  const approved = item.subset === "candidate" && item.promoted;
  badge.className = approved ? "badge is-approved" : item.subset === "augmented" ? "badge is-aug" : item.subset === "candidate" ? "badge is-cand" : "badge";
  badge.textContent = approved ? "Approved" : item.subset === "candidate" ? "Candidate" : kind;
  const image = document.createElement("img");
  image.alt = "";
  image.src = assetUrl(item, "thumbs");
  image.loading = index < 8 ? "eager" : "lazy";
  image.decoding = "async";
  image.width = item.w;
  image.height = item.h;
  image.addEventListener("error", () => {
    if (image.dataset.fallback) return;
    image.dataset.fallback = "1";
    image.src = assetUrl(item, "images");
  });
  thumb.append(badge, image);

  const body = document.createElement("span");
  body.className = "card-body";
  const file = document.createElement("span");
  file.className = "file";
  file.textContent = item.file;
  const sub = document.createElement("span");
  sub.className = "card-sub";
  const swatch = document.createElement("span");
  swatch.className = `swatch is-${item.palette}`;
  swatch.setAttribute("aria-hidden", "true");
  const subText = document.createElement("span");
  subText.textContent = `${paletteLabel(item.palette)} · ${formatTime(item.t)}`;
  sub.append(swatch, subText);
  body.append(file, sub);
  button.append(thumb, body);
  const shell = document.createElement("div");
  shell.className = "card-shell";
  shell.append(button);
  if (item.subset === "candidate") {
    const pick = document.createElement("label");
    pick.className = "pick";
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = selected.has(item.sha);
    box.setAttribute("aria-label", `Select ${item.file} for review`);
    box.addEventListener("click", (event) => event.stopPropagation());
    box.addEventListener("change", () => {
      if (box.checked) selected.add(item.sha);
      else selected.delete(item.sha);
      saveSelected();
    });
    const caption = document.createElement("span");
    caption.textContent = "Select";
    pick.append(box, caption);
    shell.append(pick);
  }
  const tools = document.createElement("div");
  tools.className = "card-tools";
  const shaButton = document.createElement("button");
  shaButton.type = "button";
  shaButton.className = "mini-copy";
  shaButton.dataset.copy = item.sha;
  shaButton.textContent = `sha ${shortHash(item.sha)}`;
  const videoButton = document.createElement("button");
  videoButton.type = "button";
  videoButton.className = "mini-copy";
  videoButton.dataset.copy = item.video;
  videoButton.textContent = `id ${item.video}`;
  tools.append(shaButton, videoButton);
  shell.append(tools);
  return shell;
}

function resetGrid() {
  state.cursor = 0;
  grid.replaceChildren();
  grid.removeAttribute("aria-busy");
  delete grid.dataset.lastOrigin;
  appendPage();
}

function appendPage() {
  if (state.cursor >= state.visible.length) {
    more.hidden = true;
    empty.hidden = state.visible.length !== 0;
    return;
  }
  empty.hidden = true;
  let end = Math.min(state.visible.length, state.cursor + PAGE_SIZE);
  if (state.group && end < state.visible.length) {
    const origin = state.visible[end - 1].origin;
    while (end < state.visible.length && state.visible[end].origin === origin) end += 1;
  }
  const fragment = document.createDocumentFragment();
  if (!state.group) {
    for (let index = state.cursor; index < end; index += 1) {
      fragment.append(renderCard(state.visible[index], index));
    }
  } else {
    let row = null;
    let current = grid.dataset.lastOrigin || "";
    for (let index = state.cursor; index < end; index += 1) {
      const item = state.visible[index];
      if (item.origin !== current || !row) {
        if (item.origin === current && !row) {
          row = grid.querySelector(".group:last-child .grid");
        }
        if (item.origin !== current || !row) {
          const section = document.createElement("section");
          section.className = "group";
          const title = document.createElement("h3");
          title.className = "group-title";
          title.textContent = `${item.title} · ${formatTime(item.t)}`;
          row = document.createElement("div");
          row.className = "grid";
          section.append(title, row);
          fragment.append(section);
          current = item.origin;
        }
      }
      row.append(renderCard(item, index));
    }
    grid.dataset.lastOrigin = current;
  }
  grid.append(fragment);
  state.cursor = end;
  more.hidden = state.cursor >= state.visible.length;
}

function applyFilters(scroll) {
  state.visible = state.images.filter(matches);
  if (state.index >= 0) {
    const openFile = new URLSearchParams(location.search).get("image");
    const nextIndex = state.visible.findIndex((item) => item.file === openFile);
    state.index = nextIndex;
    if (nextIndex >= 0) fillLightbox(state.visible[nextIndex]);
    else if (dialog.open) dialog.close();
  }
  updateFacetCounts();
  resetGrid();
  updateCount();
  if (scroll) {
    const countRow = document.querySelector(".countrow");
    const top = countRow.getBoundingClientRect().top;
    if (top < 8) window.scrollTo({ top: Math.max(0, window.scrollY + top - 12) });
  }
}

function onFilterChange() {
  state.q = qInput.value.trim().toLowerCase();
  state.video = videoSelect.value;
  applyFilters(true);
  writeUrl();
}

function fillStats() {
  const real = state.images.filter((item) => item.subset === "real").length;
  const augmented = state.images.filter((item) => item.subset === "augmented").length;
  const candidates = state.images.filter((item) => item.subset === "candidate").length;
  const videos = new Set(state.images.filter((item) => item.subset === "real").map((item) => item.video)).size;
  document.getElementById("stat-real").textContent = numberFormat.format(real);
  document.getElementById("stat-augmented").textContent = numberFormat.format(augmented);
  document.getElementById("stat-candidates").textContent = numberFormat.format(candidates);
  document.getElementById("stat-videos").textContent = numberFormat.format(videos);
}

function fillVideos() {
  const groups = new Map();
  for (const item of state.images) {
    if (!groups.has(item.video) || item.subset === "real") groups.set(item.video, item.title);
  }
  const entries = [...groups.entries()].sort((a, b) => a[1].localeCompare(b[1], "en", { sensitivity: "base" }));
  videoSelect.options[0].dataset.title = "All source videos";
  for (const [id, title] of entries) {
    const option = document.createElement("option");
    option.value = id;
    option.dataset.title = title;
    option.textContent = title;
    videoSelect.append(option);
  }
}

function fillLightbox(item) {
  const kind = item.subset === "candidate" && item.promoted ? "Approved" : item.subset === "candidate" ? "Candidate" : item.subset === "augmented" ? "Augmented" : "Real";
  lbTitle.textContent = item.file;
  lbBadge.textContent = kind;
  lbImage.alt = `${kind} ${item.title}, ${paletteLabel(item.palette)} frame`;
  lbImage.src = assetUrl(item, "images");
  lbPosition.textContent = `${numberFormat.format(state.index + 1)} of ${numberFormat.format(state.visible.length)}`;
  lbSource.textContent = item.sourceName;
  const url = safeYoutube(item.sourceUrl);
  if (url) {
    lbLink.href = url;
    lbLink.hidden = false;
    lbLink.textContent = `Watch source video at ${formatTime(item.t)}`;
  } else {
    lbLink.hidden = true;
    lbLink.removeAttribute("href");
  }
  if (item.subset === "augmented") {
    lbOriginal.hidden = false;
    lbOriginal.dataset.file = item.origin;
    lbOpsRow.hidden = false;
    const list = document.createElement("ul");
    list.className = "op-list";
    for (const op of item.ops) {
      const entry = document.createElement("li");
      entry.textContent = op;
      list.append(entry);
    }
    lbOps.replaceChildren(list);
  } else {
    lbOriginal.hidden = true;
    lbOpsRow.hidden = true;
    lbOps.replaceChildren();
  }
  lbPalette.textContent = paletteLabel(item.palette);
  lbSize.textContent = `${item.w} × ${item.h}`;
  lbSha.textContent = shortHash(item.sha);
  lbSha.dataset.full = item.sha;
  lbVideo.textContent = item.video;
  lbVideo.dataset.full = item.video;
  if (item.subset === "candidate") {
    lbReviewRow.hidden = false;
    lbReview.textContent = `${item.group || "candidate"} · similarity ${item.similarity || "—"} · classifier ${item.prob || "—"}`;
  } else {
    lbReviewRow.hidden = true;
    lbReview.textContent = "";
  }
  lbLicense.textContent = "CC BY 3.0 · attribute Earthworks";
  prevBtn.disabled = state.index <= 0;
  nextBtn.disabled = state.index >= state.visible.length - 1;
}

function openAt(index) {
  state.index = index;
  fillLightbox(state.visible[index]);
  if (!dialog.open) dialog.showModal();
  writeUrl();
  for (const delta of [-1, 1]) {
    const neighbor = state.visible[index + delta];
    if (!neighbor) continue;
    const image = new Image();
    image.src = assetUrl(neighbor, "images");
  }
}

function openFile(file) {
  const visibleIndex = state.visible.findIndex((item) => item.file === file);
  if (visibleIndex >= 0) {
    openAt(visibleIndex);
    return;
  }
  if (!state.byFile.has(file)) return;
  state.subset = "all";
  state.palette = "";
  state.ops.clear();
  state.q = "";
  syncControls();
  applyFilters(false);
  const index = state.visible.findIndex((item) => item.file === file);
  if (index >= 0) openAt(index);
}

function step(delta) {
  const next = state.index + delta;
  if (next < 0 || next >= state.visible.length) return;
  openAt(next);
}

function openFromUrl() {
  const file = new URLSearchParams(location.search).get("image");
  if (!file) return;
  let index = state.visible.findIndex((item) => item.file === file);
  if (index < 0 && state.byFile.has(file)) {
    state.q = "";
    state.palette = "";
    state.ops.clear();
    state.video = "";
    state.subset = "all";
    syncControls();
    applyFilters(false);
    index = state.visible.findIndex((item) => item.file === file);
  }
  if (index >= 0) openAt(index);
}

function setFiltersOpen(open) {
  panel.classList.toggle("is-open", open);
  filterBackdrop.hidden = !open;
  filterToggle.setAttribute("aria-expanded", String(open));
}

qInput.addEventListener("input", onFilterChange);
videoSelect.addEventListener("change", onFilterChange);
document.getElementById("filters").addEventListener("submit", (event) => {
  event.preventDefault();
  onFilterChange();
});
for (const button of subsetButtons) {
  button.addEventListener("click", () => {
    state.subset = button.dataset.subset || "all";
    if (state.video && !state.images.some((item) => item.video === state.video && passesSubset(item, state.subset))) {
      state.video = "";
    }
    syncControls();
    applyFilters(true);
    writeUrl();
  });
}
for (const button of paletteButtons) {
  button.addEventListener("click", () => {
    state.palette = button.dataset.palette || "";
    syncControls();
    applyFilters(true);
    writeUrl();
  });
}
for (const button of opButtons) {
  button.addEventListener("click", () => {
    const op = button.dataset.op;
    if (state.ops.has(op)) state.ops.delete(op);
    else state.ops.add(op);
    syncControls();
    applyFilters(true);
    writeUrl();
  });
}
groupInput.addEventListener("change", () => {
  state.group = groupInput.checked;
  resetGrid();
  writeUrl();
});
clearBtn.addEventListener("click", () => {
  state.q = "";
  state.subset = "all";
  state.palette = "";
  state.ops.clear();
  state.video = "";
  syncControls();
  applyFilters(true);
  writeUrl();
});
grid.addEventListener("click", (event) => {
  const copy = event.target.closest("[data-copy]");
  if (copy) {
    event.preventDefault();
    event.stopPropagation();
    copyText(copy.dataset.copy, copy);
    return;
  }
  if (event.target.closest(".pick")) return;
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  openAt(Number(button.dataset.index));
});
lbOriginal.addEventListener("click", () => {
  if (lbOriginal.dataset.file) openFile(lbOriginal.dataset.file);
});
prevBtn.addEventListener("click", () => step(-1));
nextBtn.addEventListener("click", () => step(1));
document.getElementById("lb-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  if (state.index === -1) return;
  state.index = -1;
  writeUrl();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && panel.classList.contains("is-open")) {
    setFiltersOpen(false);
    return;
  }
  if (!dialog.open) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    step(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    step(-1);
  }
});
async function copyText(text, button) {
  const label = button.dataset.label || button.textContent;
  button.dataset.label = label;
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "Copied";
  } catch {
    button.textContent = "Copy failed";
  }
  window.setTimeout(() => {
    button.textContent = button.dataset.label;
  }, 1200);
}

copyBtn.addEventListener("click", () => copyText(lbSha.dataset.full || "", copyBtn));
document.getElementById("lb-copy-video").addEventListener("click", () => {
  copyText(lbVideo.dataset.full || "", document.getElementById("lb-copy-video"));
});
document.getElementById("copy-selected").addEventListener("click", () => {
  copyText([...selected].join("\n"), document.getElementById("copy-selected"));
});
filterToggle.addEventListener("click", () => setFiltersOpen(!panel.classList.contains("is-open")));
filterClose.addEventListener("click", () => setFiltersOpen(false));
filterBackdrop.addEventListener("click", () => setFiltersOpen(false));

const moreObserver = new IntersectionObserver((entries) => {
  if (entries.some((entry) => entry.isIntersecting)) appendPage();
}, { rootMargin: "600px" });
moreObserver.observe(more);

function assetVersion() {
  const script = document.querySelector("script[src*='app.js']");
  if (!script) return "";
  try {
    return new URL(script.src).searchParams.get("v") || "";
  } catch {
    return "";
  }
}

function showCatalogError(error) {
  grid.replaceChildren();
  grid.removeAttribute("aria-busy");
  const box = document.createElement("div");
  box.className = "catalog-error";
  const title = document.createElement("p");
  title.className = "catalog-error-title";
  title.textContent = "The image catalog failed to load.";
  const detail = document.createElement("p");
  detail.textContent = error && error.message ? error.message : String(error);
  const retry = document.createElement("button");
  retry.type = "button";
  retry.textContent = "Retry";
  retry.addEventListener("click", () => {
    box.remove();
    countEl.textContent = "Loading catalog…";
    main(true);
  });
  box.append(title, detail, retry);
  grid.append(box);
  countEl.textContent = "The image catalog failed to load.";
}

async function main(retry) {
  let data;
  const version = assetVersion();
  const url = `manifest.json?v=${encodeURIComponent(version)}${retry ? `&retry=${Date.now()}` : ""}`;
  try {
    const response = await fetch(url, { cache: retry ? "reload" : "default" });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} while fetching ${url}`);
    }
    const text = await response.text();
    try {
      data = JSON.parse(text);
    } catch (parseError) {
      throw new Error(`Catalog was not valid JSON (${parseError.message}). The response started with: ${text.slice(0, 80)}`);
    }
  } catch (error) {
    showCatalogError(error);
    return;
  }
  if (!data || !Array.isArray(data.items)) {
    const shape = data && Array.isArray(data.images) ? "an older catalog shape" : "an unexpected shape";
    showCatalogError(new Error(`This page expected a versioned catalog but received ${shape}. Retry to bypass a stale cached file.`));
    return;
  }
  loadSelected();
  state.images = hydrate(data);
  state.byFile = new Map(state.images.map((item) => [item.file, item]));
  fillStats();
  fillVideos();
  readUrl();
  syncControls();
  applyFilters(false);
  openFromUrl();
  if (state.index < 0) writeUrl();
}

main(false);
