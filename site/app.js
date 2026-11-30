const PALETTE_PARAM = {
  "": "",
  grayscale: "grayscale OGI",
  "false-color": "false-color OGI (ironbow/rainbow)",
};

const PALETTE_TO_PARAM = {
  "": "",
  "grayscale OGI": "grayscale",
  "false-color OGI (ironbow/rainbow)": "false-color",
};

const numberFormat = new Intl.NumberFormat("en-US");

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const countEl = document.getElementById("count");
const clearBtn = document.getElementById("clear");
const qInput = document.getElementById("q");
const videoSelect = document.getElementById("video");
const paletteButtons = [...document.querySelectorAll(".palette button")];
const toolbar = document.querySelector(".toolbar");
const dialog = document.getElementById("lightbox");
const lbImage = document.getElementById("lb-image");
const lbTitle = document.getElementById("lb-title");
const lbSource = document.getElementById("lb-source");
const lbLink = document.getElementById("lb-link");
const lbPosition = document.getElementById("lb-position");
const lbPalette = document.getElementById("lb-palette");
const lbSize = document.getElementById("lb-size");
const lbSha = document.getElementById("lb-sha");
const lbLicense = document.getElementById("lb-license");
const prevBtn = document.getElementById("lb-prev");
const nextBtn = document.getElementById("lb-next");
const copyBtn = document.getElementById("lb-copy");

const state = {
  images: [],
  visible: [],
  q: "",
  palette: "",
  video: "",
  index: -1,
};

function paletteLabel(palette) {
  if (palette.startsWith("grayscale")) return "Grayscale";
  if (palette.startsWith("false-color")) return "False color";
  return palette;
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

function readUrl() {
  const params = new URLSearchParams(location.search);
  state.q = (params.get("q") || "").trim().toLowerCase();
  const paletteKey = params.get("palette") || "";
  state.palette = Object.prototype.hasOwnProperty.call(PALETTE_PARAM, paletteKey)
    ? PALETTE_PARAM[paletteKey]
    : "";
  state.video = params.get("video") || "";
}

function writeUrl() {
  const params = new URLSearchParams();
  if (state.q) params.set("q", state.q);
  const paletteKey = PALETTE_TO_PARAM[state.palette] || "";
  if (paletteKey) params.set("palette", paletteKey);
  if (state.video) params.set("video", state.video);
  if (state.index >= 0 && state.visible[state.index]) {
    params.set("image", state.visible[state.index].file);
  }
  const query = params.toString();
  const next = query ? `${location.pathname}?${query}` : location.pathname;
  history.replaceState(null, "", next);
}

function syncControls() {
  qInput.value = state.q;
  const knownVideo = [...videoSelect.options].some((option) => option.value === state.video);
  videoSelect.value = knownVideo ? state.video : "";
  if (!knownVideo) state.video = "";
  for (const button of paletteButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.palette === state.palette));
  }
}

function matches(item) {
  if (state.palette && item.palette !== state.palette) return false;
  if (state.video && item.video !== state.video) return false;
  if (state.q && !item.file.toLowerCase().includes(state.q)) return false;
  return true;
}

function updateCount() {
  const total = state.images.length;
  const shown = state.visible.length;
  let text = `Showing ${numberFormat.format(shown)} of ${numberFormat.format(total)}`;
  countEl.textContent = text;
  const filtered = Boolean(state.q || state.palette || state.video);
  clearBtn.hidden = !filtered;
}

function renderCard(item, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card";
  button.dataset.index = String(index);
  button.setAttribute(
    "aria-label",
    `${item.file}, ${paletteLabel(item.palette)}, ${formatTime(item.t)}`,
  );

  const thumb = document.createElement("span");
  thumb.className = "thumb";
  const image = document.createElement("img");
  image.alt = "";
  image.src = `thumbs/${encodeURIComponent(item.file)}`;
  image.loading = index < 12 ? "eager" : "lazy";
  image.decoding = "async";
  image.width = item.w;
  image.height = item.h;
  image.addEventListener("error", () => {
    if (image.dataset.fallback) return;
    image.dataset.fallback = "1";
    image.src = `images/${encodeURIComponent(item.file)}`;
  });
  thumb.append(image);

  const body = document.createElement("span");
  body.className = "card-body";
  const file = document.createElement("span");
  file.className = "file";
  file.textContent = item.file;
  const sub = document.createElement("span");
  sub.className = "card-sub";
  const swatch = document.createElement("span");
  swatch.className = `swatch ${item.palette.startsWith("false-color") ? "is-color" : "is-gray"}`;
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
  state.visible.forEach((item, index) => fragment.append(renderCard(item, index)));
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
  const images = state.images;
  const videos = new Set(images.map((item) => item.video)).size;
  const gray = images.filter((item) => item.palette.startsWith("grayscale")).length;
  const color = images.filter((item) => item.palette.startsWith("false-color")).length;
  document.getElementById("stat-images").textContent = numberFormat.format(images.length);
  document.getElementById("stat-videos").textContent = numberFormat.format(videos);
  document.getElementById("stat-gray").textContent = numberFormat.format(gray);
  document.getElementById("stat-color").textContent = numberFormat.format(color);
}

function fillVideos() {
  const groups = new Map();
  for (const item of state.images) {
    const group = groups.get(item.video) || { title: item.title, count: 0 };
    group.count += 1;
    groups.set(item.video, group);
  }
  const entries = [...groups.entries()].sort((a, b) =>
    a[1].title.localeCompare(b[1].title, "en", { sensitivity: "base" }),
  );
  for (const [id, info] of entries) {
    const option = document.createElement("option");
    option.value = id;
    option.textContent = `${info.title} (${info.count})`;
    videoSelect.append(option);
  }
}

function fillLightbox(item) {
  lbTitle.textContent = item.file;
  lbImage.alt = `${item.title}, ${paletteLabel(item.palette)} optical gas imaging frame`;
  lbImage.src = `images/${encodeURIComponent(item.file)}`;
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
  lbPalette.textContent = item.palette;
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
    image.src = `images/${encodeURIComponent(item.file)}`;
  }
}

function openFromUrl() {
  const file = new URLSearchParams(location.search).get("image");
  if (!file) return;
  let index = state.visible.findIndex((item) => item.file === file);
  if (index < 0 && state.images.some((item) => item.file === file)) {
    state.q = "";
    state.palette = "";
    state.video = "";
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

for (const button of paletteButtons) {
  button.addEventListener("click", () => {
    state.palette = button.dataset.palette || "";
    for (const other of paletteButtons) {
      other.setAttribute("aria-pressed", String(other === button));
    }
    applyFilters(true);
    writeUrl();
  });
}

clearBtn.addEventListener("click", () => {
  state.q = "";
  state.palette = "";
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
  state.images = data.images;
  fillStats();
  fillVideos();
  readUrl();
  syncControls();
  applyFilters(false);
  openFromUrl();
  if (state.index < 0) writeUrl();
}

main();
