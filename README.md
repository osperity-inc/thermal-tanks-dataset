# Thermal storage-tank images (curated: tank batteries / multi-tank views)

168 optical gas imaging (OGI) frames of oilfield storage tanks — mostly wide side views of rows of vertical tanks at tank batteries, terminals and production facilities — taken from 18 Earthworks infrared videos (FLIR GF320, mid-wave IR).

This curated set was built on 2026-12-01 from the reviewer-approved reference frames: the source videos of 18 approved example frames were kept, all other frames of the earlier 2,002-image collection were removed. Frames were visually checked on contact sheets; none were clearly off-topic.

## Contents

- `images/` — 168 JPEG frames (cropped to the camera image, FLIR on-screen overlay retained)
  - 168 from the 18 approved source videos
  - palettes: grayscale OGI: 165, false-color OGI (ironbow/rainbow): 3
- `manifest.csv` — one row per image: filename, source_url (YouTube link with timestamp), source_name, license, width, height, sha256, kind, palette, flag

## Augmented set

[`augmented/`](augmented/) has 840 images derived from these 168 real frames, five variants of each frame. They are transformed copies (flip, small rotation, crop, brightness, and similar), not new camera frames. The manifest, method, and contact sheets are in that folder. The [gallery](https://osperity-inc.github.io/thermal-tanks-dataset/) browses the real frames and these variants together.

Do not split train and test across the same source video. Keep every real frame from a video, and all five augmentations of those frames, on the same side of the split.

## Candidates

[`candidates/`](candidates/) holds 352 **unreviewed** frames from 121 Earthworks videos. They are not part of the curated 168. In the gallery they appear only under Subset → Candidates.

## License and attribution

All frames are stills from videos published by **Earthworks** (https://www.youtube.com/@EarthworksAction) on YouTube under the **Creative Commons Attribution 3.0 (CC BY 3.0)** license (https://creativecommons.org/licenses/by/3.0/). Attribution: "Earthworks, CC BY 3.0". Each image's exact source video and timestamp is in `manifest.csv`. Frames were cropped/re-encoded; no other changes were made. Only CC BY-licensed videos are included.

## Approved source videos (18)

- [Apache Weissmies/Alta Central Tank Battery, Reeves County, TX (September 2018) [uploaded 20181005]](https://www.youtube.com/watch?v=-OMyaG1MwgQ) — 2 frames
- [BHP Billiton Zaiontz-A Well Site, Karnes County, TX (July 2018) [uploaded 20190305]](https://www.youtube.com/watch?v=3PVABgKJ8V8) — 15 frames
- [Bridgemark Corporation Well Pad, Orange County, CA [uploaded 20160916]](https://www.youtube.com/watch?v=1DW2wJsd2yg) — 9 frames
- [Caza Operating Alisa Ogden 15 Well Site, Eddy County, NM (March 2020) [uploaded 20200313]](https://www.youtube.com/watch?v=NJEPk_K9KtY) — 6 frames
- [Cooper & Brain Inc. Bank of America Lease Tank Farm, LA County, CA (September 2019) [uploaded 20191017]](https://www.youtube.com/watch?v=lBxhvCUyH74) — 9 frames
- [EagleRidge Barnett Shale Paddock Unit FLIR Video April 9, 2014 in Denton, TX [uploaded 20140701]](https://www.youtube.com/watch?v=b4rpTjJcVCI) — 11 frames
- [EnerVest Operating Cole Well Site, Denton County, TX (May 2016) [uploaded 20170815]](https://www.youtube.com/watch?v=9K7u7zig2DE) — 8 frames
- [Grose Unit, Karnes County, TX [uploaded 20160805]](https://www.youtube.com/watch?v=4RNomQ8x7W8) — 5 frames
- [Matador Production Company Jimmy Kone Well Site, Eddy County, NM (June 2018) [uploaded 20180614]](https://www.youtube.com/watch?v=8RYzN8JDF9o) — 7 frames
- [MDC Texas Operator Pick Pocket 21 Well Site, Reeves County, TX (January 2020) [uploaded 20200124]](https://www.youtube.com/watch?v=OEmxQTnq4FI) — 9 frames
- [MDC Texas Operator, American Pharoah 2H Well Site,  Reeves County, TX (September 2020) [uploaded 20200929]](https://www.youtube.com/watch?v=Rb4llVKESpo) — 15 frames
- [Mewbourne Oil Co Foreigner 33 4 W2JO Fee Com #001H Well Site, Eddy County, NM (March 2019) [uploaded 20190404]](https://www.youtube.com/watch?v=IZJslLykphM) — 14 frames
- [PDC Energy ALM 33v 314 Well Site, Weld County, CO (June 2018) [uploaded 20180709]](https://www.youtube.com/watch?v=kTOLJFc4MFc) — 6 frames
- [SandRidge Energy Dusenbury Well Site, Harper County, KS [uploaded 20170410]](https://www.youtube.com/watch?v=Iu7b37uLBh0) — 14 frames
- [Sun Mountain Jewett 1 23 Lease Compilation: July 2018 - January 2020 [uploaded 20200515]](https://www.youtube.com/watch?v=j8B6mvTeU-A) — 4 frames
- [Surge Operating Wolfe-Mcann Well Site, Howard County, TX (Nov 2017) [uploaded 20171209]](https://www.youtube.com/watch?v=-dgqbh0p7qk) — 14 frames
- [Wrigley 187 Well Pad, Reeves County, TX [uploaded 20161019]](https://www.youtube.com/watch?v=b8WHO23dWPM) — 8 frames
- [XTO Nobles Well Pad, Midland County, TX (June 2018) [uploaded 20180710]](https://www.youtube.com/watch?v=uidxkGaGA5o) — 12 frames

## All source videos

- `-OMyaG1MwgQ` [Apache Weissmies/Alta Central Tank Battery, Reeves County, TX (September 2018) [uploaded 20181005]](https://www.youtube.com/watch?v=-OMyaG1MwgQ) — 2
- `-dgqbh0p7qk` [Surge Operating Wolfe-Mcann Well Site, Howard County, TX (Nov 2017) [uploaded 20171209]](https://www.youtube.com/watch?v=-dgqbh0p7qk) — 14
- `1DW2wJsd2yg` [Bridgemark Corporation Well Pad, Orange County, CA [uploaded 20160916]](https://www.youtube.com/watch?v=1DW2wJsd2yg) — 9
- `3PVABgKJ8V8` [BHP Billiton Zaiontz-A Well Site, Karnes County, TX (July 2018) [uploaded 20190305]](https://www.youtube.com/watch?v=3PVABgKJ8V8) — 15
- `4RNomQ8x7W8` [Grose Unit, Karnes County, TX [uploaded 20160805]](https://www.youtube.com/watch?v=4RNomQ8x7W8) — 5
- `8RYzN8JDF9o` [Matador Production Company Jimmy Kone Well Site, Eddy County, NM (June 2018) [uploaded 20180614]](https://www.youtube.com/watch?v=8RYzN8JDF9o) — 7
- `9K7u7zig2DE` [EnerVest Operating Cole Well Site, Denton County, TX (May 2016) [uploaded 20170815]](https://www.youtube.com/watch?v=9K7u7zig2DE) — 8
- `IZJslLykphM` [Mewbourne Oil Co Foreigner 33 4 W2JO Fee Com #001H Well Site, Eddy County, NM (March 2019) [uploaded 20190404]](https://www.youtube.com/watch?v=IZJslLykphM) — 14
- `Iu7b37uLBh0` [SandRidge Energy Dusenbury Well Site, Harper County, KS [uploaded 20170410]](https://www.youtube.com/watch?v=Iu7b37uLBh0) — 14
- `NJEPk_K9KtY` [Caza Operating Alisa Ogden 15 Well Site, Eddy County, NM (March 2020) [uploaded 20200313]](https://www.youtube.com/watch?v=NJEPk_K9KtY) — 6
- `OEmxQTnq4FI` [MDC Texas Operator Pick Pocket 21 Well Site, Reeves County, TX (January 2020) [uploaded 20200124]](https://www.youtube.com/watch?v=OEmxQTnq4FI) — 9
- `Rb4llVKESpo` [MDC Texas Operator, American Pharoah 2H Well Site,  Reeves County, TX (September 2020) [uploaded 20200929]](https://www.youtube.com/watch?v=Rb4llVKESpo) — 15
- `b4rpTjJcVCI` [EagleRidge Barnett Shale Paddock Unit FLIR Video April 9, 2014 in Denton, TX [uploaded 20140701]](https://www.youtube.com/watch?v=b4rpTjJcVCI) — 11
- `b8WHO23dWPM` [Wrigley 187 Well Pad, Reeves County, TX [uploaded 20161019]](https://www.youtube.com/watch?v=b8WHO23dWPM) — 8
- `j8B6mvTeU-A` [Sun Mountain Jewett 1 23 Lease Compilation: July 2018 - January 2020 [uploaded 20200515]](https://www.youtube.com/watch?v=j8B6mvTeU-A) — 4
- `kTOLJFc4MFc` [PDC Energy ALM 33v 314 Well Site, Weld County, CO (June 2018) [uploaded 20180709]](https://www.youtube.com/watch?v=kTOLJFc4MFc) — 6
- `lBxhvCUyH74` [Cooper & Brain Inc. Bank of America Lease Tank Farm, LA County, CA (September 2019) [uploaded 20191017]](https://www.youtube.com/watch?v=lBxhvCUyH74) — 9
- `uidxkGaGA5o` [XTO Nobles Well Pad, Midland County, TX (June 2018) [uploaded 20180710]](https://www.youtube.com/watch?v=uidxkGaGA5o) — 12
