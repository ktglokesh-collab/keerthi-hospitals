# Keerthi Hospitals — Audit & Media Selection Report

## 1. Existing Website Audit (`https://keerthi-hospital.netlify.app/`)
- **Discovered Routes (6)**: `/`, `/about`, `/services`, `/testimonials`, `/gallery`, `/contact`.
- **Verified Hospital Facts Extracted**:
  - Name: Keerthi Hospitals (`Compassionate Care, Trusted Expertise` / interior crest `Care • Compassion • Trust`)
  - Address: `J4G9+84H, H.no. 7-52/7, Fasalwadi Village, Near Fasalwadi X Roads, Sangareddy Mandal, Telangana 502294`
  - Phone: `084650 00939` (`tel:08465000939`)
  - Timings: `Open 24 Hours / 7 Days a week`
  - Rating: `4.2/5` (`Trusted by 40+ happy patients on Google.`)
  - Services (6): `General Medicine`, `Emergency & Trauma`, `General Surgery`, `Maternity & Child Care`, `Diagnostics`, `Orthopedics`
  - Patient Testimonials (5): S R, Sri Gowri Reddy, Purnanand Gajjala, Mahendar Reddy, Ajmeera Rajesh
  - Verified Visual Assets: `logo.png` and 6 facility photos (`hospital-building.png`, `reception-waiting.png`, `hospital-entrance.png`, `ct-scan.png`, `x-ray-machine.png`, `icu-ward.png`)

## 2. Continuous Directorial Pipeline (All 9 Unique Archives · 1,084 WebP Frames)
Built with `ffmpeg` (`minterpolate` bidir AOBMC motion compensation on aerial, gatehouse, glass-door, and reception sequences), **Lenis** (`lerp: 0.055`), **GSAP ScrollTrigger**, bounded sliding-window `Blob` + `createImageBitmap` GPU pre-decoding (`lastRenderedBmp` blank-frame fallback), one-way non-boomerang `aerial-opening.mp4`, a full-viewport open architectural Click-to-Enter threshold, a crisp `@2x` retina **KEERTHI | HOSPITALS** corner plaque (`keerthi-seal.png`), and scroll-scrubbed centered 100% solid architectural blocks (`0` `backdrop-blur` shimmer, `0` HUD progress bars, `0` left rails, `0` gradients, `0` fade/bounce jitter):

1. `01-aerial-horizon` (`227bc476_1080p` `096 -> 085` interpolated to `48` frames + one-way `aerial-opening.mp4`)
2. `02-roadside-approach` (`b58467fd_1080p` `001–096`, `96` frames) -> **Freeze 1**: *Keerthi Hospitals* (solid white block matching bright plaster)
3. `03-campus-orbit` (`3e1818a6_1080p` `001–240`, `144` dense frames) -> **Freeze 2**: *Fasalwadi, Sangareddy · Open 24 Hours* (warm limestone block)
4. `05-gatehouse-welcome` (`b6790d54_1080p` `001–032` interpolated to `48` frames)
5. `04-gate-pillar-reveal` (`58d673af_1080p` `060–240`, `128` frames, real granite pillar wipe cleanly after `KEERTHPALS` transient artifact in `001–040`) -> **Freeze 3**: *Treating every patient like family.* (charcoal granite block matching gate pillar)
6. `06-courtyard-axis` (`299b026f_1080p` `001–096`, `96` frames) -> **Freeze 4**: *Six specialties under one roof.* (crisp white facade block + solid rounded service pills)
7. `07-portico-ascent` (`d28e78e6_1080p` reversed `096 -> 001`, `96` frames) -> **Freeze 5**: *24×7 Emergency & Consultation Desk* (deep architectural slate block)
8. `08-glass-door-entry` (`227bc476_1080p` `026–077` interpolated to `96` frames)
9. `09-reception-emblem` (`b6790d54_1080p` `034–096` interpolated to `84` frames) -> **Freeze 6**: *Spotless clinical spaces.* (warm espresso stone block matching cove wall)
10. `10-oak-corridor` (`4e4f8310` `001–104`, `104` frames, trimmed cleanly prior to generated doctor badge close-up)
11. `11-atrium-sanctuary` (`ec34b871_1080p` `001–240`, `144` dense frames) -> **Permanent Freeze 7**: Luminous sunlit white Care Console at `100%` scroll

## 3. Deduplication & Unverified Fact Protection
- **Duplicate Archives Ignored**: `...227bc476_1080p1-jpg-frames.zip` and `...4e4f83101-jpg-frames.zip` (exact byte-for-byte duplicates).
- **Zero Fabricated Claims**: No individual doctor profiles, external developer contact emails, or unverified medical claims invented; `/doctors` transparently directs visitors to `084650 00939`.
