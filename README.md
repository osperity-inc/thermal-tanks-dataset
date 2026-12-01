# Thermal storage-tank images (curated: tank batteries / multi-tank views)

235 optical gas imaging (OGI) frames of oilfield storage tanks — mostly wide side views of rows of vertical tanks at tank batteries, terminals and production facilities — taken from 50 Earthworks infrared videos (FLIR GF320, mid-wave IR).

This curated set was built on 2026-12-01 from the reviewer-approved reference frames: the source videos of 18 approved example frames were kept (168 frames), and all other frames of the earlier 2,002-image collection were removed. Later the same day, 67 additional frames were selected from a candidate search and added, bringing the set to 235 frames from 50 videos.

## Contents

- `images/` — 235 JPEG frames (cropped to the camera image, FLIR on-screen overlay retained)
  - 168 from the 18 originally approved source videos
  - 67 added from candidate review on 2026-12-01 (67 frames from 32 newly approved videos)
  - palettes: grayscale OGI: 232, false-color OGI (ironbow/rainbow): 3
- `manifest.csv` — one row per image: filename, source_url (YouTube link with timestamp), source_name, license, width, height, sha256, kind, palette, flag

## Augmented set

[`augmented/`](augmented/) has 1175 images derived from these 235 real frames, five variants of each frame. They are transformed copies (flip, small rotation, crop, brightness, and similar), not new camera frames. The original 840 variants (seed `20261201`) were left unchanged; 335 new variants of the 67 added frames were built with seed `20261268` (`20261201+67`). The manifest, method, and contact sheets are in that folder. The [gallery](https://osperity-inc.github.io/thermal-tanks-dataset/) browses the real frames and these variants together.

Do not split train and test across the same source video. Keep every real frame from a video, and all five augmentations of those frames, on the same side of the split.

## Candidates

[`candidates/`](candidates/) still holds the 352-frame candidate search set from 121 Earthworks videos (that folder was not changed). 67 of those frames were approved on 2026-12-01 and copied into the curated set; the other 285 remain unreviewed. In the gallery the full candidate set appears under Subset → Candidates.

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

## Added 2026-12-01 from candidate review

67 frames: 67 from 32 new videos. Palettes in this batch: grayscale OGI: 67.
- [Jetta Barstow 1 Well, Ward County, TX (March 2017) [uploaded 20170830]](https://www.youtube.com/watch?v=17evAwbb5mY) — 2 frames
- [Clayton Williams Hogan 148, Reeves County, TX [uploaded 20170622]](https://www.youtube.com/watch?v=2XsDU8tBOHI) — 2 frames
- [EGL Resources CG Lease 19 Well #2, Reeves County, TX (June 2018) [uploaded 20180702]](https://www.youtube.com/watch?v=3KsplSCj5GI) — 1 frames
- [Mewbourne Oil Co. Jester Well Site #001H, Eddy County, NM (June 2018) [uploaded 20180618]](https://www.youtube.com/watch?v=69Je1JyzXwg) — 5 frames
- [Apache TXL North Unit Central Battery, Ector County, TX [uploaded 20170627]](https://www.youtube.com/watch?v=9dOXWjhgpPk) — 1 frames
- [Rosetta Man o' War + worker, Pecos, TX (April 2017) [uploaded 20170620]](https://www.youtube.com/watch?v=AvoUWf5WpEc) — 1 frames
- [Primexx Operating Meeker Canadian 108-109 10H Well Site, Reeves County, TX (April 2019) [uploaded 20190529]](https://www.youtube.com/watch?v=BHPuo_xf1YE) — 2 frames
- [EagleRidge Operating Paddock 1H-3H Lease, Denton, TX [uploaded 20170321]](https://www.youtube.com/watch?v=FOj_TQBnLkk) — 1 frames
- [DiamondBack Desperado State C 19-21-18 Well Site, Reeves County, TX (November 2019) [uploaded 20191210]](https://www.youtube.com/watch?v=FkRyj6fQQB0) — 1 frames
- [Davis 6 Unit, Reeves County, TX (Jan 2017) [uploaded 20170221]](https://www.youtube.com/watch?v=GSIncGhGO6o) — 1 frames
- [White Star Duncan Well Site, Payne County, OK (Aug 2017) [uploaded 20170905]](https://www.youtube.com/watch?v=HiYQl_N3x28) — 6 frames
- [Great Western Marcus LD Well Site, Weld County, CO (August 2018) [uploaded 20180828]](https://www.youtube.com/watch?v=IX35UCKpbR4) — 1 frames
- [MDC Texas Operator American Pharoah 2H Well Site, Reeves County, TX (January 2020) [uploaded 20200124]](https://www.youtube.com/watch?v=MQtceFebhWk) — 1 frames
- [Zavanna LLC Arrowhead 10-3 Well Site, Williams County, ND [uploaded 20170719]](https://www.youtube.com/watch?v=OQEi5sI1EW0) — 1 frames
- [Jody Oil & Gas Sanders A SWD, Harper County, KS [uploaded 20170410]](https://www.youtube.com/watch?v=PyXTsUzyYWU) — 1 frames
- [Oxy USA Patton Gathering Facility, Eddy County, NM (Jan 2019) [uploaded 20190131]](https://www.youtube.com/watch?v=RywrvN3n-gM) — 9 frames
- [COG Operating Roadster State Com #1H Well Site,  Eddy County, NM (June 2018) [uploaded 20180614]](https://www.youtube.com/watch?v=SamVPYVCllw) — 1 frames
- [Naftex Racetrack Hills Tank Battery, Kern County, CA (May 2017) [uploaded 20170731]](https://www.youtube.com/watch?v=V8MsGoFok_U) — 1 frames
- [Rosetta Man o' War Lease & worker, Reeves County, TX (April 2017) [uploaded 20170601]](https://www.youtube.com/watch?v=Yppz6dYNUps) — 1 frames
- [Aethon Energy Prest Condensate Tank Battery, Caddo Parish, LA (Aug 2017) [uploaded 20171017]](https://www.youtube.com/watch?v=Z8EwOe1gYxA) — 1 frames
- [Lucid Energy Road Runner Processing Facility, Eddy County, NM (June 2018) [uploaded 20180614]](https://www.youtube.com/watch?v=aUmQXrNpECM) — 3 frames
- [Endeavor Energy Resources Scharbauer Lease, Midland County, TX [uploaded 20161108]](https://www.youtube.com/watch?v=cK1l5ykhEjI) — 1 frames
- [MD America Energy Black Tip 1H Well Site, Brazos County, TX (May 2016) [uploaded 20170815]](https://www.youtube.com/watch?v=d5Dar7xd30Y) — 2 frames
- [Primexx Operating Meeker Candian Unit 108-109W Well #1H, Reeves County, TX (January 2020) [uploaded 20200203]](https://www.youtube.com/watch?v=imxdaOJvdz4) — 3 frames
- [MDC Texas Operator LLC Seattle Slew Well Site, Reeves County, TX (April 2019) [uploaded 20190524]](https://www.youtube.com/watch?v=ivjvMD4sSug) — 4 frames
- [Mewbourne Oil Co. Queen Well Site #001H & #002H, Eddy County, NM (June 2018) [uploaded 20180618]](https://www.youtube.com/watch?v=iyCGW5WPIpU) — 2 frames
- [EOG Parker Unit, Karnes County, TX (July 2016) [uploaded 20160805]](https://www.youtube.com/watch?v=odcyt-yxhKA) — 2 frames
- [Parsley Energy Kauffman State Unit C4-6-1H Well Site, Reeves County, TX (November 2019) [uploaded 20191210]](https://www.youtube.com/watch?v=pkbSzmCeIZk) — 1 frames
- [Indigo Materials Holly CP Facility, DeSoto Parish, LA (June 2017) [uploaded 20171024]](https://www.youtube.com/watch?v=rjuLKrVozB4) — 1 frames
- [Buckeye Brine Coshocton Injection Facility, Coshocton County, OH (March 2018) [uploaded 20180410]](https://www.youtube.com/watch?v=rsVmjp3HO0w) — 1 frames
- [Primexx Operating Meeker Canadian Unit 108-109W, Reeves County, TX (March 2018) [uploaded 20180417]](https://www.youtube.com/watch?v=uxVPEAX_QWE) — 2 frames
- [Primexx Operating Armstrong Lease, Reeves County, TX (June 2018) [uploaded 20180702]](https://www.youtube.com/watch?v=wK2tx0ojDcs) — 5 frames

## All source videos

- `-OMyaG1MwgQ` [Apache Weissmies/Alta Central Tank Battery, Reeves County, TX (September 2018) [uploaded 20181005]](https://www.youtube.com/watch?v=-OMyaG1MwgQ) — 2
- `-dgqbh0p7qk` [Surge Operating Wolfe-Mcann Well Site, Howard County, TX (Nov 2017) [uploaded 20171209]](https://www.youtube.com/watch?v=-dgqbh0p7qk) — 14
- `17evAwbb5mY` [Jetta Barstow 1 Well, Ward County, TX (March 2017) [uploaded 20170830]](https://www.youtube.com/watch?v=17evAwbb5mY) — 2
- `1DW2wJsd2yg` [Bridgemark Corporation Well Pad, Orange County, CA [uploaded 20160916]](https://www.youtube.com/watch?v=1DW2wJsd2yg) — 9
- `2XsDU8tBOHI` [Clayton Williams Hogan 148, Reeves County, TX [uploaded 20170622]](https://www.youtube.com/watch?v=2XsDU8tBOHI) — 2
- `3KsplSCj5GI` [EGL Resources CG Lease 19 Well #2, Reeves County, TX (June 2018) [uploaded 20180702]](https://www.youtube.com/watch?v=3KsplSCj5GI) — 1
- `3PVABgKJ8V8` [BHP Billiton Zaiontz-A Well Site, Karnes County, TX (July 2018) [uploaded 20190305]](https://www.youtube.com/watch?v=3PVABgKJ8V8) — 15
- `4RNomQ8x7W8` [Grose Unit, Karnes County, TX [uploaded 20160805]](https://www.youtube.com/watch?v=4RNomQ8x7W8) — 5
- `69Je1JyzXwg` [Mewbourne Oil Co. Jester Well Site #001H, Eddy County, NM (June 2018) [uploaded 20180618]](https://www.youtube.com/watch?v=69Je1JyzXwg) — 5
- `8RYzN8JDF9o` [Matador Production Company Jimmy Kone Well Site, Eddy County, NM (June 2018) [uploaded 20180614]](https://www.youtube.com/watch?v=8RYzN8JDF9o) — 7
- `9K7u7zig2DE` [EnerVest Operating Cole Well Site, Denton County, TX (May 2016) [uploaded 20170815]](https://www.youtube.com/watch?v=9K7u7zig2DE) — 8
- `9dOXWjhgpPk` [Apache TXL North Unit Central Battery, Ector County, TX [uploaded 20170627]](https://www.youtube.com/watch?v=9dOXWjhgpPk) — 1
- `AvoUWf5WpEc` [Rosetta Man o' War + worker, Pecos, TX (April 2017) [uploaded 20170620]](https://www.youtube.com/watch?v=AvoUWf5WpEc) — 1
- `BHPuo_xf1YE` [Primexx Operating Meeker Canadian 108-109 10H Well Site, Reeves County, TX (April 2019) [uploaded 20190529]](https://www.youtube.com/watch?v=BHPuo_xf1YE) — 2
- `FOj_TQBnLkk` [EagleRidge Operating Paddock 1H-3H Lease, Denton, TX [uploaded 20170321]](https://www.youtube.com/watch?v=FOj_TQBnLkk) — 1
- `FkRyj6fQQB0` [DiamondBack Desperado State C 19-21-18 Well Site, Reeves County, TX (November 2019) [uploaded 20191210]](https://www.youtube.com/watch?v=FkRyj6fQQB0) — 1
- `GSIncGhGO6o` [Davis 6 Unit, Reeves County, TX (Jan 2017) [uploaded 20170221]](https://www.youtube.com/watch?v=GSIncGhGO6o) — 1
- `HiYQl_N3x28` [White Star Duncan Well Site, Payne County, OK (Aug 2017) [uploaded 20170905]](https://www.youtube.com/watch?v=HiYQl_N3x28) — 6
- `IX35UCKpbR4` [Great Western Marcus LD Well Site, Weld County, CO (August 2018) [uploaded 20180828]](https://www.youtube.com/watch?v=IX35UCKpbR4) — 1
- `IZJslLykphM` [Mewbourne Oil Co Foreigner 33 4 W2JO Fee Com #001H Well Site, Eddy County, NM (March 2019) [uploaded 20190404]](https://www.youtube.com/watch?v=IZJslLykphM) — 14
- `Iu7b37uLBh0` [SandRidge Energy Dusenbury Well Site, Harper County, KS [uploaded 20170410]](https://www.youtube.com/watch?v=Iu7b37uLBh0) — 14
- `MQtceFebhWk` [MDC Texas Operator American Pharoah 2H Well Site, Reeves County, TX (January 2020) [uploaded 20200124]](https://www.youtube.com/watch?v=MQtceFebhWk) — 1
- `NJEPk_K9KtY` [Caza Operating Alisa Ogden 15 Well Site, Eddy County, NM (March 2020) [uploaded 20200313]](https://www.youtube.com/watch?v=NJEPk_K9KtY) — 6
- `OEmxQTnq4FI` [MDC Texas Operator Pick Pocket 21 Well Site, Reeves County, TX (January 2020) [uploaded 20200124]](https://www.youtube.com/watch?v=OEmxQTnq4FI) — 9
- `OQEi5sI1EW0` [Zavanna LLC Arrowhead 10-3 Well Site, Williams County, ND [uploaded 20170719]](https://www.youtube.com/watch?v=OQEi5sI1EW0) — 1
- `PyXTsUzyYWU` [Jody Oil & Gas Sanders A SWD, Harper County, KS [uploaded 20170410]](https://www.youtube.com/watch?v=PyXTsUzyYWU) — 1
- `Rb4llVKESpo` [MDC Texas Operator, American Pharoah 2H Well Site,  Reeves County, TX (September 2020) [uploaded 20200929]](https://www.youtube.com/watch?v=Rb4llVKESpo) — 15
- `RywrvN3n-gM` [Oxy USA Patton Gathering Facility, Eddy County, NM (Jan 2019) [uploaded 20190131]](https://www.youtube.com/watch?v=RywrvN3n-gM) — 9
- `SamVPYVCllw` [COG Operating Roadster State Com #1H Well Site,  Eddy County, NM (June 2018) [uploaded 20180614]](https://www.youtube.com/watch?v=SamVPYVCllw) — 1
- `V8MsGoFok_U` [Naftex Racetrack Hills Tank Battery, Kern County, CA (May 2017) [uploaded 20170731]](https://www.youtube.com/watch?v=V8MsGoFok_U) — 1
- `Yppz6dYNUps` [Rosetta Man o' War Lease & worker, Reeves County, TX (April 2017) [uploaded 20170601]](https://www.youtube.com/watch?v=Yppz6dYNUps) — 1
- `Z8EwOe1gYxA` [Aethon Energy Prest Condensate Tank Battery, Caddo Parish, LA (Aug 2017) [uploaded 20171017]](https://www.youtube.com/watch?v=Z8EwOe1gYxA) — 1
- `aUmQXrNpECM` [Lucid Energy Road Runner Processing Facility, Eddy County, NM (June 2018) [uploaded 20180614]](https://www.youtube.com/watch?v=aUmQXrNpECM) — 3
- `b4rpTjJcVCI` [EagleRidge Barnett Shale Paddock Unit FLIR Video April 9, 2014 in Denton, TX [uploaded 20140701]](https://www.youtube.com/watch?v=b4rpTjJcVCI) — 11
- `b8WHO23dWPM` [Wrigley 187 Well Pad, Reeves County, TX [uploaded 20161019]](https://www.youtube.com/watch?v=b8WHO23dWPM) — 8
- `cK1l5ykhEjI` [Endeavor Energy Resources Scharbauer Lease, Midland County, TX [uploaded 20161108]](https://www.youtube.com/watch?v=cK1l5ykhEjI) — 1
- `d5Dar7xd30Y` [MD America Energy Black Tip 1H Well Site, Brazos County, TX (May 2016) [uploaded 20170815]](https://www.youtube.com/watch?v=d5Dar7xd30Y) — 2
- `imxdaOJvdz4` [Primexx Operating Meeker Candian Unit 108-109W Well #1H, Reeves County, TX (January 2020) [uploaded 20200203]](https://www.youtube.com/watch?v=imxdaOJvdz4) — 3
- `ivjvMD4sSug` [MDC Texas Operator LLC Seattle Slew Well Site, Reeves County, TX (April 2019) [uploaded 20190524]](https://www.youtube.com/watch?v=ivjvMD4sSug) — 4
- `iyCGW5WPIpU` [Mewbourne Oil Co. Queen Well Site #001H & #002H, Eddy County, NM (June 2018) [uploaded 20180618]](https://www.youtube.com/watch?v=iyCGW5WPIpU) — 2
- `j8B6mvTeU-A` [Sun Mountain Jewett 1 23 Lease Compilation: July 2018 - January 2020 [uploaded 20200515]](https://www.youtube.com/watch?v=j8B6mvTeU-A) — 4
- `kTOLJFc4MFc` [PDC Energy ALM 33v 314 Well Site, Weld County, CO (June 2018) [uploaded 20180709]](https://www.youtube.com/watch?v=kTOLJFc4MFc) — 6
- `lBxhvCUyH74` [Cooper & Brain Inc. Bank of America Lease Tank Farm, LA County, CA (September 2019) [uploaded 20191017]](https://www.youtube.com/watch?v=lBxhvCUyH74) — 9
- `odcyt-yxhKA` [EOG Parker Unit, Karnes County, TX (July 2016) [uploaded 20160805]](https://www.youtube.com/watch?v=odcyt-yxhKA) — 2
- `pkbSzmCeIZk` [Parsley Energy Kauffman State Unit C4-6-1H Well Site, Reeves County, TX (November 2019) [uploaded 20191210]](https://www.youtube.com/watch?v=pkbSzmCeIZk) — 1
- `rjuLKrVozB4` [Indigo Materials Holly CP Facility, DeSoto Parish, LA (June 2017) [uploaded 20171024]](https://www.youtube.com/watch?v=rjuLKrVozB4) — 1
- `rsVmjp3HO0w` [Buckeye Brine Coshocton Injection Facility, Coshocton County, OH (March 2018) [uploaded 20180410]](https://www.youtube.com/watch?v=rsVmjp3HO0w) — 1
- `uidxkGaGA5o` [XTO Nobles Well Pad, Midland County, TX (June 2018) [uploaded 20180710]](https://www.youtube.com/watch?v=uidxkGaGA5o) — 12
- `uxVPEAX_QWE` [Primexx Operating Meeker Canadian Unit 108-109W, Reeves County, TX (March 2018) [uploaded 20180417]](https://www.youtube.com/watch?v=uxVPEAX_QWE) — 2
- `wK2tx0ojDcs` [Primexx Operating Armstrong Lease, Reeves County, TX (June 2018) [uploaded 20180702]](https://www.youtube.com/watch?v=wK2tx0ojDcs) — 5
