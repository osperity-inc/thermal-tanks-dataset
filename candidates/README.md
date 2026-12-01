# Thermal storage-tank CANDIDATES (for review, not yet in the curated set)

352 candidate OGI frames from 121 Earthworks infrared videos (FLIR GF320), selected because they resemble the 18 approved reference frames (wide/side views of rows of vertical storage tanks at tank batteries, terminals and well sites).

- new source videos (not among the 18 approved): 119 videos, 350 frames
- extra frames from the 18 approved videos: 2

## How they were selected

1. Frames sampled every 2 s from CC BY Earthworks videos (earlier pool + newly downloaded videos).
2. CLIP ViT-B/32 embeddings; ranked by mean top-3 cosine similarity to the 18 approved frames and by a logistic-regression classifier trained on manual accept/reject labels.
3. pHash dedup (within video >=12, global >=8) plus CLIP near-duplicate removal (cosine >0.95 within a video); at most 15 frames per video including frames already in the curated set.
4. Every frame reviewed manually on contact sheets; flares, separators only, close-ups, distant/tiny tanks, dark/smoke-dominated and visible-light frames rejected.
5. CC BY licence of every source video re-verified on 2026-12-01 (video appears in YouTube results filtered to Creative Commons).

## Files

- `images/` — JPEG frames (camera image cropped, FLIR overlay kept)
- `manifest.csv` — curated schema + `similarity` (mean top-3 CLIP cosine to the 18 references), `classifier_prob`, `group` (new_video / approved_video_extra_frame); rows grouped by source video
- `sheets/<video_id>.jpg` — contact sheet per source video (header = id/title; labels = frame name, similarity)
- `overview.jpg` — best frame per new source video, labeled with video id (frame count) and title

## License

All frames are stills from Earthworks YouTube videos licensed CC BY 3.0 (https://creativecommons.org/licenses/by/3.0/). Attribution: "Earthworks, CC BY 3.0". Source video + timestamp per image in manifest.csv.

## Source videos

- `-uxRKbUqHmY` [Holly Energy Partners White City Station Eddy County, NM (March 2017)](https://www.youtube.com/watch?v=-uxRKbUqHmY) — 2 frames
- `0lqZXIF7AXA` [Mewbourne Oil Zeppelin 32 W2LI State Com Well Site, Eddy County, NM (March 2020)](https://www.youtube.com/watch?v=0lqZXIF7AXA) — 5 frames
- `16Q3KXIJbAE` [Yolanda Well Pad, Ritchie County, WV](https://www.youtube.com/watch?v=16Q3KXIJbAE) — 1 frames
- `17evAwbb5mY` [Jetta Barstow 1 Well, Ward County, TX (March 2017)](https://www.youtube.com/watch?v=17evAwbb5mY) — 4 frames
- `1XMsfZF_oxg` [Primexx Operating Meeker Canadian Unit 108 109W Well #1H, Reeves County, TX (October 2018)](https://www.youtube.com/watch?v=1XMsfZF_oxg) — 1 frames
- `1yShoVzhNSQ` [Whiptail Midstream SJB Central Deposit Facility, San Juan County, NM (Jan 2018)](https://www.youtube.com/watch?v=1yShoVzhNSQ) — 6 frames
- `2XsDU8tBOHI` [Clayton Williams Hogan 148, Reeves County, TX](https://www.youtube.com/watch?v=2XsDU8tBOHI) — 2 frames
- `3447xi4L4Sc` [DLK Black River SWD #1, Eddy County, NM (September 2018)](https://www.youtube.com/watch?v=3447xi4L4Sc) — 4 frames
- `3BjsNkVSwbE` [White Star Duncan Lease, Payne County, OK](https://www.youtube.com/watch?v=3BjsNkVSwbE) — 1 frames
- `3HYHKuit69A` [Encana Patton Trust South Gathering Facility, Karnes County, TX (December 2018)](https://www.youtube.com/watch?v=3HYHKuit69A) — 4 frames
- `3KsplSCj5GI` [EGL Resources CG Lease 19 Well #2, Reeves County, TX (June 2018)](https://www.youtube.com/watch?v=3KsplSCj5GI) — 3 frames
- `3e8saToYFHw` [Matador Joe & Kathy Coleman, Eddy County, NM (June 2018)](https://www.youtube.com/watch?v=3e8saToYFHw) — 4 frames
- `4p5lfU3KOyI` [EWS #3 Injection Well, Weld County, CO](https://www.youtube.com/watch?v=4p5lfU3KOyI) — 2 frames
- `5BZN2xrjAM8` [Encana Qualls 28H M358 Tank Battery, Weld County, CO (May 2016)](https://www.youtube.com/watch?v=5BZN2xrjAM8) — 1 frames
- `5Cx_h8z5GS4` [SRC Energy Burton K25-69-1HNL Well Site, Weld County, CO (October 2019)](https://www.youtube.com/watch?v=5Cx_h8z5GS4) — 3 frames
- `5Kjq_1Sv_4s` [Anadarko Dearmin Well Site, Weld County, CO (February 2020)](https://www.youtube.com/watch?v=5Kjq_1Sv_4s) — 2 frames
- `69Je1JyzXwg` [Mewbourne Oil Co. Jester Well Site #001H, Eddy County, NM (June 2018)](https://www.youtube.com/watch?v=69Je1JyzXwg) — 9 frames
- `6Tnfr4WDFco` [Energy Transfer Partners Hoban Gin Compressor Station, Reeves County, TX (February 2019)](https://www.youtube.com/watch?v=6Tnfr4WDFco) — 1 frames
- `6tVl0bV9L2E` [Matador Kathy Coleman #206H Well Site, Eddy County, NM (July 2017)](https://www.youtube.com/watch?v=6tVl0bV9L2E) — 3 frames
- `86nUbX8hjdQ` [Magnolia Oil and Gas Operating Gawlik Unit Well Site, Karnes County, TX (December 2018)](https://www.youtube.com/watch?v=86nUbX8hjdQ) — 9 frames
- `8VudNuJKc5A` [Parsley Energy Dusek 45-4-13H Well Site, Midland County, TX (November 2019)](https://www.youtube.com/watch?v=8VudNuJKc5A) — 6 frames
- `91G-9b4YEgA` [Surge Operating Wolfe-McCann Well Site, Reeves County, TX (April 2018)](https://www.youtube.com/watch?v=91G-9b4YEgA) — 3 frames
- `9dOXWjhgpPk` [Apache TXL North Unit Central Battery, Ector County, TX](https://www.youtube.com/watch?v=9dOXWjhgpPk) — 1 frames
- `9ii3MO5xVFM` [Range Resources William Paxton Launcher, Washington County, PA (October 2018)](https://www.youtube.com/watch?v=9ii3MO5xVFM) — 1 frames
- `ACt9dILn3l4` [Encana Water Resource Hub, British Columbia, CA](https://www.youtube.com/watch?v=ACt9dILn3l4) — 1 frames
- `Ak_wXp_Ys5o` [Encana Venado Canyon Well Site, Sandoval County, NM (October 2018)](https://www.youtube.com/watch?v=Ak_wXp_Ys5o) — 1 frames
- `AqRZoiW5AZM` [MDC Texas Operator LLC Gallant Fox 9 Battery, Reeves County, TX (April 2019)](https://www.youtube.com/watch?v=AqRZoiW5AZM) — 8 frames
- `AvoUWf5WpEc` [Rosetta Man o' War + worker, Pecos, TX (April 2017)](https://www.youtube.com/watch?v=AvoUWf5WpEc) — 1 frames
- `BHPuo_xf1YE` [Primexx Operating Meeker Canadian 108-109 10H Well Site, Reeves County, TX (April 2019)](https://www.youtube.com/watch?v=BHPuo_xf1YE) — 9 frames
- `BbvsSxXsWDM` [BPX Operating Company Gretchen Northrup, Reeves County, TX (May 2021)](https://www.youtube.com/watch?v=BbvsSxXsWDM) — 1 frames
- `Bn3bYRs8eZA` [Callon Eagle Ford Unknown Gathering Facility, McMullen County, TX (November 2020)](https://www.youtube.com/watch?v=Bn3bYRs8eZA) — 1 frames
- `C0K9gKBnU1s` [Great Western Oil & Gas Postle IC 11 4HN Well Site, Weld County, CO (June 2018)](https://www.youtube.com/watch?v=C0K9gKBnU1s) — 2 frames
- `CejyDfhv0nk` [XTO Nobles Well Site, Midland County, TX (November 2018)](https://www.youtube.com/watch?v=CejyDfhv0nk) — 2 frames
- `De5FQ854qd0` [MDC Texas Operator Pick Pocket 21 Well Site, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=De5FQ854qd0) — 3 frames
- `DfgBBTu3G9w` [Carrizo Grady State Unit, Reeves County, TX (September 2020)](https://www.youtube.com/watch?v=DfgBBTu3G9w) — 6 frames
- `DuRvkW38iCg` [Matador Production Company SST 6 State Well Site, Eddy County, NM (March 2019)](https://www.youtube.com/watch?v=DuRvkW38iCg) — 4 frames
- `FCBh18wi6zU` [Crestone Peak Resources Segal Oil Storage Facility, Weld County, CO (August 2018)](https://www.youtube.com/watch?v=FCBh18wi6zU) — 3 frames
- `FOj_TQBnLkk` [EagleRidge Operating Paddock 1H-3H Lease, Denton, TX](https://www.youtube.com/watch?v=FOj_TQBnLkk) — 3 frames
- `FkRyj6fQQB0` [DiamondBack Desperado State C 19-21-18 Well Site, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=FkRyj6fQQB0) — 5 frames
- `GSIncGhGO6o` [Davis 6 Unit, Reeves County, TX (Jan 2017)](https://www.youtube.com/watch?v=GSIncGhGO6o) — 2 frames
- `H3gtSDunjps` [MDC Texas Operator Seattle Slew Well Site, Reeves County, TX (March 2020)](https://www.youtube.com/watch?v=H3gtSDunjps) — 2 frames
- `HOeCgHcV428` [Primexx Operating Meeker Canadian Unit 108-109W, Reeves County, TX (April 2018)](https://www.youtube.com/watch?v=HOeCgHcV428) — 8 frames
- `HiYQl_N3x28` [White Star Duncan Well Site, Payne County, OK (Aug 2017)](https://www.youtube.com/watch?v=HiYQl_N3x28) — 6 frames
- `IX35UCKpbR4` [Great Western Marcus LD Well Site, Weld County, CO (August 2018)](https://www.youtube.com/watch?v=IX35UCKpbR4) — 4 frames
- `JJjXX_JDh8U` [Tap Rock Operating Pliny the Elder Fee #215H Well Site, Eddy County, NM (November 2019)](https://www.youtube.com/watch?v=JJjXX_JDh8U) — 1 frames
- `JUnVPRXiLIs` [Primexx Operating Red Unit 136-137E #10H, Reeves County, TX (June 2018)](https://www.youtube.com/watch?v=JUnVPRXiLIs) — 3 frames
- `Jo8SLkIDdg8` [DiamondBack State C 19-15 Battery, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=Jo8SLkIDdg8) — 2 frames
- `KU_Pt0sa4iE` [Devon Energy Emerald PWU 20 1H Tank Battery, Eddy County, NM (March 2019](https://www.youtube.com/watch?v=KU_Pt0sa4iE) — 1 frames
- `KdrKZw6xYqY` [BTA Oil Watts Federal #001 Well Site, Eddy County, NM (March 2018)](https://www.youtube.com/watch?v=KdrKZw6xYqY) — 3 frames
- `LNZ6PFGlI6I` [KP Kauffman Company Gutherie #1 and #2 Tank Battery, Adams County, CO (August 2018)](https://www.youtube.com/watch?v=LNZ6PFGlI6I) — 7 frames
- `LSyUX67Mepk` [Signal Hill Petroleum Eureka Christenon Tank Farm September 2019](https://www.youtube.com/watch?v=LSyUX67Mepk) — 1 frames
- `MQtceFebhWk` [MDC Texas Operator American Pharoah 2H Well Site, Reeves County, TX (January 2020)](https://www.youtube.com/watch?v=MQtceFebhWk) — 2 frames
- `MkILc3hx2Lk` [BTA Oil Producers Watts Federal Well Site, Eddy County, NM](https://www.youtube.com/watch?v=MkILc3hx2Lk) — 3 frames
- `MrFnnVSND0E` [Encana Love Crews Central Collection Facility](https://www.youtube.com/watch?v=MrFnnVSND0E) — 2 frames
- `OOaIxoVnMYk` [RSP Permian Bus Barn Well Pad, Midland County, TX](https://www.youtube.com/watch?v=OOaIxoVnMYk) — 2 frames
- `OQEi5sI1EW0` [Zavanna LLC Arrowhead 10-3 Well Site, Williams County, ND](https://www.youtube.com/watch?v=OQEi5sI1EW0) — 1 frames
- `PyXTsUzyYWU` [Jody Oil & Gas Sanders A SWD, Harper County, KS](https://www.youtube.com/watch?v=PyXTsUzyYWU) — 1 frames
- `QAaMWzzfoQU` [Statoil & Gas LP Melissa 31-30 Well Site, Benson County, ND](https://www.youtube.com/watch?v=QAaMWzzfoQU) — 1 frames
- `QTYuL89r47Y` [Primexx Operating Red Unit Well Site, Reeves County, TX (September 2018)](https://www.youtube.com/watch?v=QTYuL89r47Y) — 4 frames
- `RDUvj4krt5o` [Great Western Schneider Well Site, Weld County, CO (February 2020)](https://www.youtube.com/watch?v=RDUvj4krt5o) — 3 frames
- `RywrvN3n-gM` [Oxy USA Patton Gathering Facility, Eddy County, NM (Jan 2019)](https://www.youtube.com/watch?v=RywrvN3n-gM) — 13 frames
- `SamVPYVCllw` [COG Operating Roadster State Com #1H Well Site,  Eddy County, NM (June 2018)](https://www.youtube.com/watch?v=SamVPYVCllw) — 2 frames
- `U8t8J0zn0yI` [Marathon Oil Unknown Gathering Facility, Eddy County, NM (September 2018)](https://www.youtube.com/watch?v=U8t8J0zn0yI) — 1 frames
- `UpVB17YkrO4` [Caza Operating Alisa Ogden 15 Well Site, Eddy County, NM (November 2019)](https://www.youtube.com/watch?v=UpVB17YkrO4) — 3 frames
- `V8MsGoFok_U` [Naftex Racetrack Hills Tank Battery, Kern County, CA (May 2017)](https://www.youtube.com/watch?v=V8MsGoFok_U) — 1 frames
- `W2NCq3hNgg4` [Mid-Con Energy Operating A.H. McElmurray Well Pad, Taylor County, TX](https://www.youtube.com/watch?v=W2NCq3hNgg4) — 5 frames
- `WmuewED_JNI` [Extraction Oil & Gas C Street Well Site, Weld County, CO (October 2019)](https://www.youtube.com/watch?v=WmuewED_JNI) — 4 frames
- `X3Dd_5QWiKI` [Bonanza Latham 14-2 Well Site, Weld County, CO (February 2020)](https://www.youtube.com/watch?v=X3Dd_5QWiKI) — 1 frames
- `XU4puZtySnA` [Vaquero Midstream Caymus Processing Plant, Pecos County, TX (June 2018)](https://www.youtube.com/watch?v=XU4puZtySnA) — 2 frames
- `X_33RqCB5xQ` [XTO Emma Tartt Well Site, Karnes County, TX (Dec 2018)](https://www.youtube.com/watch?v=X_33RqCB5xQ) — 1 frames
- `Xxz1uUKsI2M` [R&B Oil & Gas Bowerman Farms Lease, Harper County, KS](https://www.youtube.com/watch?v=Xxz1uUKsI2M) — 1 frames
- `YBITZnLf2QE` [Great Western De Tienne Well Site, Weld County, CO (February 2020)](https://www.youtube.com/watch?v=YBITZnLf2QE) — 3 frames
- `Yppz6dYNUps` [Rosetta Man o' War Lease & worker, Reeves County, TX (April 2017)](https://www.youtube.com/watch?v=Yppz6dYNUps) — 2 frames
- `Z8EwOe1gYxA` [Aethon Energy Prest Condensate Tank Battery, Caddo Parish, LA (Aug 2017)](https://www.youtube.com/watch?v=Z8EwOe1gYxA) — 4 frames
- `ZTx6tc5uwnM` [Newfield Lori Well Site, Kingfisher County, OK (Aug 2017)](https://www.youtube.com/watch?v=ZTx6tc5uwnM) — 2 frames
- `_OgtdudbaHk` [Mewbourne Oil Company Foreigner 33/4 W2LM Fee #1H Well Site, Eddy County, NM (November 2019)](https://www.youtube.com/watch?v=_OgtdudbaHk) — 1 frames
- `_eFQRQiX5fs` [DiamondBack Warlander West 503 WA Well Site, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=_eFQRQiX5fs) — 7 frames
- `aUmQXrNpECM` [Lucid Energy Road Runner Processing Facility, Eddy County, NM (June 2018)](https://www.youtube.com/watch?v=aUmQXrNpECM) — 3 frames
- `cK1l5ykhEjI` [Endeavor Energy Resources Scharbauer Lease, Midland County, TX](https://www.youtube.com/watch?v=cK1l5ykhEjI) — 1 frames
- `caGZQMbW39I` [MTN Energy Cotton Gin SWD, Reeves County, TX](https://www.youtube.com/watch?v=caGZQMbW39I) — 1 frames
- `d5Dar7xd30Y` [MD America Energy Black Tip 1H Well Site, Brazos County, TX (May 2016)](https://www.youtube.com/watch?v=d5Dar7xd30Y) — 3 frames
- `dFy9kc15FA8` [Matador Production Company Ogrid #228937 Coleman South TB Well Site, Eddy County, NM (March 2019)](https://www.youtube.com/watch?v=dFy9kc15FA8) — 3 frames
- `daUImjqwxVA` [Prest Condensate Tank Battery, Caddo Parish, LA](https://www.youtube.com/watch?v=daUImjqwxVA) — 1 frames
- `gWHd6tgoKCs` [MDC Texas Operator Seattle Slew Well Site, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=gWHd6tgoKCs) — 1 frames
- `glazB2vS8CI` [HRC Operating Fort Berthold 2H Well Site, Dunn County, ND](https://www.youtube.com/watch?v=glazB2vS8CI) — 1 frames
- `hKc-vX9Ul10` [Rosetta Resources Man o' War Well Site, Pecos County, TX (Nov)](https://www.youtube.com/watch?v=hKc-vX9Ul10) — 3 frames
- `hq3G37eWfzo` [EFS Midstream CGP 71 Processing Plant, Karnes County, TX (April 2017)](https://www.youtube.com/watch?v=hq3G37eWfzo) — 1 frames
- `imxdaOJvdz4` [Primexx Operating Meeker Candian Unit 108-109W Well #1H, Reeves County, TX (January 2020)](https://www.youtube.com/watch?v=imxdaOJvdz4) — 3 frames
- `ivjvMD4sSug` [MDC Texas Operator LLC Seattle Slew Well Site, Reeves County, TX (April 2019)](https://www.youtube.com/watch?v=ivjvMD4sSug) — 8 frames
- `iyCGW5WPIpU` [Mewbourne Oil Co. Queen Well Site #001H & #002H, Eddy County, NM (June 2018)](https://www.youtube.com/watch?v=iyCGW5WPIpU) — 15 frames
- `j4WfLICtW0w` [DiamondBack Evelyn Bauer Unit, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=j4WfLICtW0w) — 1 frames
- `j_xQ_myUUW8` [31 Operating AHU 36-11 Well Site, Rio Blanco County, CO (August 2018)](https://www.youtube.com/watch?v=j_xQ_myUUW8) — 1 frames
- `lDZ3E1w0VGU` [MDC Texas Operator Seattle Slew Well Site, Reeves County, TX (February 2020)](https://www.youtube.com/watch?v=lDZ3E1w0VGU) — 1 frames
- `mGY5lyk2s-g` [Legacy H Denton Battery, Howard County, TX (May 2021)](https://www.youtube.com/watch?v=mGY5lyk2s-g) — 1 frames
- `ml8nCwnqGcU` [Hawkwood Energy Robinson Bros Well Site, Brazos County, TX (May 2016)](https://www.youtube.com/watch?v=ml8nCwnqGcU) — 1 frames
- `ncLyEaYl210` [Matador Production Company Coleman South Well Site, Eddy County,  NM (November 2019)](https://www.youtube.com/watch?v=ncLyEaYl210) — 2 frames
- `nflrYEhqJpQ` [Matador Production Company Kathy Coleman Gathering Facility, Eddy County, NM (September 2018)](https://www.youtube.com/watch?v=nflrYEhqJpQ) — 8 frames
- `o8b0n3j0Df8` [XTO Energy Well Pad, Andrews County, TX](https://www.youtube.com/watch?v=o8b0n3j0Df8) — 5 frames
- `odcyt-yxhKA` [EOG Parker Unit, Karnes County, TX (July 2016)](https://www.youtube.com/watch?v=odcyt-yxhKA) — 8 frames
- `p-Lx2-SyXCI` [BTA Oil Producers, LLC Watts Federal #001 Well Site, Eddy County, NM (June 2018)](https://www.youtube.com/watch?v=p-Lx2-SyXCI) — 1 frames
- `pkbSzmCeIZk` [Parsley Energy Kauffman State Unit C4-6-1H Well Site, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=pkbSzmCeIZk) — 2 frames
- `qIQGn1lgwgs` [Stehle Productions Pinnacle Unit 10-30 Well Site, Rio Blanco County, CO (August 2018)](https://www.youtube.com/watch?v=qIQGn1lgwgs) — 1 frames
- `qUsM9JNrbW4` [MDC Texas Operator Pick Pocket 21 Well Site, Reeves County, TX (February 2020)](https://www.youtube.com/watch?v=qUsM9JNrbW4) — 1 frames
- `rRfSPbFR74s` [Anadarko Bob Couch Well Site, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=rRfSPbFR74s) — 2 frames
- `rapJl5MxPyY` [Tall City Operations Wormer 69-70 Unit E, Reeves County, TX (September 2020)](https://www.youtube.com/watch?v=rapJl5MxPyY) — 1 frames
- `rjuLKrVozB4` [Indigo Materials Holly CP Facility, DeSoto Parish, LA (June 2017)](https://www.youtube.com/watch?v=rjuLKrVozB4) — 1 frames
- `rsVmjp3HO0w` [Buckeye Brine Coshocton Injection Facility, Coshocton County, OH (March 2018)](https://www.youtube.com/watch?v=rsVmjp3HO0w) — 4 frames
- `s1zjyc1kP84` [Alta ARD Operating COP Tract 356 Pad G Well Site, Lycoming County, PA (May 2019)](https://www.youtube.com/watch?v=s1zjyc1kP84) — 1 frames
- `s77hL5yV4PU` [PDC Energy/PDC Permian Inc. Triangle 75 Well Site, Reeves County, TX (April 2019)](https://www.youtube.com/watch?v=s77hL5yV4PU) — 2 frames
- `tqenuEmkiVE` [Noble Energy Man o' War 26 Unit C Well Site, Reeves County, TX (April 2019)](https://www.youtube.com/watch?v=tqenuEmkiVE) — 1 frames
- `u4nASwdrSSo` [Vaquero Midstream Caymus Processing Plant, Pecos County, TX (November 2018)](https://www.youtube.com/watch?v=u4nASwdrSSo) — 1 frames
- `uxVPEAX_QWE` [Primexx Operating Meeker Canadian Unit 108-109W, Reeves County, TX (March 2018)](https://www.youtube.com/watch?v=uxVPEAX_QWE) — 2 frames
- `vQiiAkjBjx0` [MDC Texas Operator LLC Special Effort 18 Well Site, Reeves County, TX (April 2019)](https://www.youtube.com/watch?v=vQiiAkjBjx0) — 7 frames
- `vsBsJS05x8Y` [DLK Black River Processing Plant, Eddy County, NM (March 2017)](https://www.youtube.com/watch?v=vsBsJS05x8Y) — 1 frames
- `wK2tx0ojDcs` [Primexx Operating Armstrong Lease, Reeves County, TX (June 2018)](https://www.youtube.com/watch?v=wK2tx0ojDcs) — 5 frames
- `wT62ZY3NyjU` [Ecopetrol Isla 4 Tank Battery, Contagallo, Colombia (October 2019)](https://www.youtube.com/watch?v=wT62ZY3NyjU) — 1 frames
- `wy3THzv1ISY` [E2 Energy Services Borton Compressor Station, Guernsey County, OH (March 2018)](https://www.youtube.com/watch?v=wy3THzv1ISY) — 2 frames
- `yA8XZgcAbT8` [Burlington Northern Fuel Storage Tank, Wyandotte County, KS](https://www.youtube.com/watch?v=yA8XZgcAbT8) — 1 frames
- `zvd3_5aUl9s` [DiamondBack Longfellow 3-13 Well Site, Reeves County, TX (November 2019)](https://www.youtube.com/watch?v=zvd3_5aUl9s) — 1 frames
- `-dgqbh0p7qk` [Surge Operating Wolfe-Mcann Well Site, Howard County, TX (Nov 2017)](https://www.youtube.com/watch?v=-dgqbh0p7qk) — 1 frames (approved video, extra frames)
- `uidxkGaGA5o` [XTO Nobles Well Pad, Midland County, TX (June 2018)](https://www.youtube.com/watch?v=uidxkGaGA5o) — 1 frames (approved video, extra frames)
