# Thermal storage-tank images (augmented)

This folder contains photometrically conservative augmentations of the curated 168-frame set of FLIR GF320 optical gas imaging (OGI) stills of oilfield storage tanks. Every image is derived from a real video frame published by **Earthworks** (https://www.youtube.com/@EarthworksAction) under the **Creative Commons Attribution 3.0 (CC BY 3.0)** license (https://creativecommons.org/licenses/by/3.0/). Attribution: "Earthworks, CC BY 3.0". The exact source frame, YouTube timestamp and the list of operations applied to it are in `manifest.csv`.

These are **not** AI-generated images. No synthetic tanks were drawn. Each file is a transformed copy of a real camera frame (horizontal flip, small rotation, crop/zoom, brightness/contrast/gamma, mild blur or sharpen, sensor-like noise, JPEG recompression, and — for a minority of grayscale sources — black-hot inversion or a false-color ironbow/rainbow palette).

## Contents

- `images/` — augmented JPEG frames, five variants per source frame, named `<source-stem>_aug0N.jpg`
- `manifest.csv` — filename, source_filename, source_sha256, source_url, augmentation (human-readable ops and parameters), width, height, sha256
- `samples_1.jpg`, `samples_2.jpg` — contact sheets of 6 source frames each with their five augmentations, for visual review

Source frames were left unchanged in the curated folder; this set is a derivative package only.

## Method

A deterministic pipeline (numpy / Pillow / SciPy, seed `20261201`) built five variants of each of the 168 curated frames (~840 images). Each variant applies **3–4 operations**, including a final JPEG recompression at a varied quality:

- horizontal flip (no vertical flip)
- small rotation (±3–5°), reflect-filled and cropped back to the source size so rotation does not introduce black borders
- random crop / zoom to 80–100% of the frame, center-biased so tanks stay in view, then resized to the source resolution
- mild scale (≥1) and translate, also reflect-filled
- brightness / contrast / gamma jitter, applied on luminance so existing false-color hues are preserved
- mild Gaussian blur or light unsharp-mask
- sensor noise: Gaussian grain plus column / row fixed-pattern noise typical of a cooled MWIR camera
- JPEG recompression at quality ~48–86
- thermal inversion (black-hot) on some grayscale frames
- a smaller share of grayscale frames remapped with ironbow or rainbow palettes

Resolution is kept at the source size (typically around 520×345, range 473–640 × 264–360). On-screen FLIR / Earthworks overlays are kept; they flip, invert or change palette along with the frame. Combinations were chosen so the five variants of one source are visually distinct (geometry and/or polarity/palette differ). Parameters are recorded in the `augmentation` column.

## Train / validation / test splits

**Do not split train and test (or train and validation) across frames from the same source video.** Nearby frames from one Earthworks video — and all of their augmentations — are highly correlated (same site, camera, lighting and often the same tanks). Treat the YouTube video id in the filename / `source_url` as the grouping key: put every frame of a given video, and every augmentation derived from those frames, on the same side of a split.

## License and attribution

Original frames: Earthworks, CC BY 3.0. This augmented set is a modification of those frames and must be attributed accordingly. When you use or redistribute it, credit Earthworks and link to the license above. See each row of `manifest.csv` for the source video and timestamp.

## Numbers

- source frames: 168
- augmented frames: 840 (5 per source)
- op counts: hflip=336, rotate=336, crop_zoom=402, scale_translate=167, photometric=545, gaussian_blur=106, unsharp=57, sensor_noise=447, thermal_invert=85, colormap_ironbow=30, colormap_rainbow=9, jpeg=840
- ops per image (incl. jpeg): {4: 840}
- black-hot inversions: 85; ironbow: 30; rainbow: 9
