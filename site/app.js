const PALETTE_LABELS = {
  grayscale: "Grayscale",
  "false-color": "False color",
  "black-hot": "Black-hot",
  ironbow: "Ironbow",
  rainbow: "Rainbow",
};

const OP_LABELS = {
  hflip: "hflip",
  rotate: "rotate",
  crop_zoom: "crop_zoom",
  scale_translate: "scale_translate",
  photometric: "photometric",
  blur: "blur",
  sharpen: "sharpen",
  noise: "noise",
  invert: "invert",
  ironbow: "ironbow",
  rainbow: "rainbow",
};

const numberFormat = new Intl.NumberFormat("en-US");

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const countEl = document.getElementById("count");
const clearBtn = document.getElementById("clear");
const qInput = document.getElementById("q");
const videoSelect = document.getElementById("video");
const groupInput = document.getElementById("group");
const toolbar = document.querySelector(".toolbar");
const dialog = document.getElementById("lightbox");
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
  q: "",
  subset: "all",
  palette: "",
  ops: new Set(),
  video: "",
  group: false,
  index: -1,
};

function paletteLabel(palette) {
  return PALETTE_LABELS[palette] || palette;
}

function formatTime(totalSeconds) {
  const seconds = Number(totalSeconds) || 0;
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${String(remainder).padStart(2, "0")}`;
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
  const folder = item.subset === "augmented" ? `augmented/${kind}` : kind;
  return `${folder}/${encodeURIComponent(item.file)}`;
}

function matchesIgnoring(item, ignore) {
  if (ignore !== "subset" && state.subset !== "all" && item.subset !== state.subset) return false;
  if (ignore !== "palette" && state.palette && item.palette !== state.palette) return false;
  if (ignore !== "video" && state.video && item.video !== state.video) return false;
  if (ignore !== "ops" && state.ops.size > 0) {
    const hasAny = item.ops.some((op) => state.ops.has(op));
    if (!hasAny) return false;
  }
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
  state.subset = subset === "real" || subset === "augmented" ? subset : "all";
  const palette = params.get("palette") || "";
  state.palette = Object.prototype.hasOwnProperty.call(PALETTE_LABELS, palette) ? palette : "";
  state.ops = new Set(
    (params.get("ops") || "")
      .split(",")
      .map((op) => op.trim())
      .filter((op) => Object.prototype.hasOwnProperty.call(OP_LABELS, op)),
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
  if (state.index >= 0 && state.visible[state.index]) {
    params.set("image", state.visible[state.index].file);
  }
  const query = params.toString();
  const next = query ? `${location.pathname}?${query}` : location.pathname;
  history.replaceState(null, "", next);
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
  for (const item of state.images) {
    if (predicate(item)) count += 1;
  }
  return count;
}

function updateFacetCounts() {
  for (const node of document.querySelectorAll("[data-for='subset']")) {
    const value = node.dataset.value;
    const count = countWhere(
      (item) => (value === "all" || item.subset === value) && matchesIgnoring(item, "subset"),
    );
    node.textContent = numberFormat.format(count);
  }
  for (const node of document.querySelectorAll("[data-for='palette']")) {
    const value = node.dataset.value;
    const count = countWhere(
      (item) => (value === "" || item.palette === value) && matchesIgnoring(item, "palette"),
    );
    node.textContent = numberFormat.format(count);
  }
  for (const node of document.querySelectorAll("[data-for='op']")) {
    const value = node.dataset.value;
    const count = countWhere(
      (item) => item.ops.includes(value) && matchesIgnoring(item, "ops"),
    );
    node.textContent = numberFormat.format(count);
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
    option.textContent = `${title} (${numberFormat.format(count)})`;
  }
}

function updateCount() {
  const total = state.images.length;
  const shown = state.visible.length;
  countEl.textContent = `Showing ${numberFormat.format(shown)} of ${numberFormat.format(total)}`;
  const filtered = Boolean(
    state.q || state.palette || state.video || state.subset !== "all" || state.ops.size,
  );
  clearBtn.hidden = !filtered;
}

function renderCard(item, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card";
  button.dataset.index = String(index);
  const kind = item.subset === "augmented" ? "Augmented" : "Real";
  button.setAttribute(
    "aria-label",
    `${kind} ${item.file}, ${paletteLabel(item.palette)}, ${formatTime(item.t)}`,
  );

  const thumb = document.createElement("span");
  thumb.className = "thumb";
  const badge = document.createElement("span");
  badge.className = item.subset === "augmented" ? "badge is-aug" : "badge";
  badge.textContent = kind;
  const image = document.createElement("img");
  image.alt = "";
  image.src = assetUrl(item, "thumbs");
  image.loading = index < 12 ? "eager" : "lazy";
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
  return button;
}

function render() {
  if (state.visible.length === 0) {
    grid.replaceChildren();
    empty.hidden = false;
    return;
  }
  empty.hidden = true;
  const fragment = document.createDocumentFragment();
  if (!state.group) {
    state.visible.forEach((item, index) => fragment.append(renderCard(item, index)));
  } else {
    const groups = new Map();
    state.visible.forEach((item, index) => {
      const group = groups.get(item.origin) || [];
      group.push({ item, index });
      groups.set(item.origin, group);
    });
    for (const item of state.images) {
      const members = groups.get(item.origin);
      if (!members || members.rendered) continue;
      members.rendered = true;
      const section = document.createElement("section");
      section.className = "group";
      const title = document.createElement("h3");
      title.className = "group-title";
      title.textContent = `${item.title} · ${formatTime(item.t)} · ${item.origin}`;
      const row = document.createElement("div");
      row.className = "grid";
      for (const member of members) row.append(renderCard(member.item, member.index));
      section.append(title, row);
      fragment.append(section);
    }
  }
  grid.replaceChildren(fragment);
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
  render();
  updateCount();
  if (scroll) {
    const countRow = document.querySelector(".countrow");
    const top = countRow.getBoundingClientRect().top;
    const offset = toolbar.offsetHeight + 8;
    if (top < offset) {
      window.scrollTo({ top: Math.max(0, window.scrollY + top - offset) });
    }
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
  const videos = new Set(state.images.map((item) => item.video)).size;
  document.getElementById("stat-real").textContent = numberFormat.format(real);
  document.getElementById("stat-augmented").textContent = numberFormat.format(augmented);
  document.getElementById("stat-all").textContent = numberFormat.format(state.images.length);
  document.getElementById("stat-videos").textContent = numberFormat.format(videos);
  document.title = `Thermal tanks — ${numberFormat.format(real)} real frames and ${numberFormat.format(augmented)} augmentations`;
}

function fillVideos() {
  const groups = new Map();
  for (const item of state.images) {
    if (item.subset !== "real") continue;
    const group = groups.get(item.video) || { title: item.title, count: 0 };
    group.count += 1;
    groups.set(item.video, group);
  }
  const entries = [...groups.entries()].sort((a, b) =>
    a[1].title.localeCompare(b[1].title, "en", { sensitivity: "base" }),
  );
  videoSelect.options[0].dataset.title = "All source videos";
  for (const [id, info] of entries) {
    const option = document.createElement("option");
    option.value = id;
    option.dataset.title = info.title;
    option.textContent = info.title;
    videoSelect.append(option);
  }
}

function fillLightbox(item) {
  const kind = item.subset === "augmented" ? "Augmented" : "Real";
  lbTitle.textContent = item.file;
  lbBadge.textContent = kind;
  lbImage.alt = `${kind} ${item.title}, ${paletteLabel(item.palette)} frame`;
  lbImage.src = assetUrl(item, "images");
  lbPosition.textContent = `${numberFormat.format(state.index + 1)} of ${numberFormat.format(state.visible.length)}`;
  lbSource.textContent = item.source_name;
  const url = safeYoutube(item.source_url);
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
    lbOps.replaceChildren();
    const list = document.createElement("ul");
    list.className = "op-list";
    for (const op of item.ops) {
      const entry = document.createElement("li");
      entry.textContent = OP_LABELS[op] || op;
      list.append(entry);
    }
    if (item.aug) list.title = item.aug;
    lbOps.append(list);
  } else {
    lbOriginal.hidden = true;
    lbOriginal.removeAttribute("data-file");
    lbOpsRow.hidden = true;
    lbOps.replaceChildren();
  }
  lbPalette.textContent = paletteLabel(item.palette);
  lbSize.textContent = `${item.w} × ${item.h}`;
  lbSha.textContent = item.sha256;
  lbLicense.textContent = "CC BY 3.0 · attribute Earthworks";
  prevBtn.disabled = state.index <= 0;
  nextBtn.disabled = state.index >= state.visible.length - 1;
}

function openAt(index) {
  state.index = index;
  fillLightbox(state.visible[index]);
  if (!dialog.open) dialog.showModal();
  writeUrl();
  prefetchNeighbors();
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

function prefetchNeighbors() {
  for (const delta of [-1, 1]) {
    const item = state.visible[state.index + delta];
    if (!item) continue;
    const image = new Image();
    image.src = assetUrl(item, "images");
  }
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

qInput.addEventListener("input", onFilterChange);
videoSelect.addEventListener("change", onFilterChange);
document.getElementById("filters").addEventListener("submit", (event) => {
  event.preventDefault();
  onFilterChange();
});

for (const button of subsetButtons) {
  button.addEventListener("click", () => {
    state.subset = button.dataset.subset || "all";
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
  render();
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
  const button = event.target.closest("button[data-index]");
  if (!button) return;
  openAt(Number(button.dataset.index));
});

lbOriginal.addEventListener("click", () => {
  const file = lbOriginal.dataset.file;
  if (file) openFile(file);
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
  if (!dialog.open) return;
  if (event.key === "ArrowRight") {
    event.preventDefault();
    step(1);
  } else if (event.key === "ArrowLeft") {
    event.preventDefault();
    step(-1);
  }
});

copyBtn.addEventListener("click", async () => {
  const value = lbSha.textContent || "";
  try {
    await navigator.clipboard.writeText(value);
    copyBtn.textContent = "Copied";
  } catch {
    copyBtn.textContent = "Select the hash";
  }
  window.setTimeout(() => {
    copyBtn.textContent = "Copy";
  }, 1400);
});

async function main() {
  let data;
  try {
    const response = await fetch("manifest.json");
    if (!response.ok) throw new Error(String(response.status));
    data = await response.json();
  } catch {
    countEl.textContent = "The image catalog failed to load.";
    return;
  }
  if (!data || !Array.isArray(data.images)) {
    countEl.textContent = "The image catalog failed to load.";
    return;
  }
  state.images = data.images.map((item) => ({ ...item, ops: item.ops || [] }));
  state.byFile = new Map(state.images.map((item) => [item.file, item]));
  fillStats();
  fillVideos();
  readUrl();
  syncControls();
  applyFilters(false);
  openFromUrl();
  if (state.index < 0) writeUrl();
}

main();
