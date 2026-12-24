# Keerthi Hospitals — Official Website

Official website for **Keerthi Hospitals, Sangareddy, Telangana, India**, engineered with Next.js, TypeScript, Tailwind CSS, **Lenis**, **GSAP**, and **ScrollTrigger** around an unobstructed full-viewport architectural cinema stage (`fixed inset-0 h-[100dvh]`) and verified hospital routes.

## Experience Architecture
- **Architectural Opening Prelude (`/`)**: Full-viewport matte white gallery screen framed by subtle hairline borders showcasing the unobstructed Keerthi Hospitals emblem, tracked Sangareddy header, editorial serif title, and **`Enter Hospital ->`** trigger (plus bottom `24×7 Emergency & Consultation Desk` direct link). Clicking parts both panels seamlessly with no resting seam crack into the one-way dawn aerial video (`aerial-opening.mp4`).
- **Pre-Decoded `ImageBitmap` Engine & Solid Blocks (`src/components/CinemaExperience.tsx`)**: Decodes frames via `Blob` + bounded sliding-window `createImageBitmap` cache synchronized with Lenis (`lerp: 0.055`), removing `backdrop-blur` tile shimmer and React scroll-state flash behind pure solid Apple-proportioned blocks.
- **Retina Brand Plaque (`public/images/brand/keerthi-seal.png`)**: `@2x` crisp vector-rendered **KEERTHI | HOSPITALS** corner plaque covering source generation marks across all HTML5 videos and canvas sequences.
- **Butter-Smooth Lenis + `2400vh` Scroll Runway (`src/components/CinemaExperience.tsx`)**: Pairs Lenis (`lerp: 0.055`, calibrated wheel inertia) with a 1,084-frame spatial sequence across all 9 unique archives (`public/media/film/`), `easeInOutSine` acceleration/braking curves, true camera Freezes at each checkpoint, and seamless optical lap-dissolves (zero fades to black, zero blur/bounce fade jitter).
- **Apple-Proportioned Solid Surfaces & Background-Matched Colors (`src/components/KineticButton.tsx`)**: Centered solid architectural blocks with generous elevation shadows, solid rounded pill buttons, zero gradients/shine/neon effects, and surface tones matched directly to each scene's plaster, granite pillar, stone wall, or sunlit atrium.
- **Verified Hospital Routes**: `/`, `/services`, `/doctors`, `/facilities`, `/about`, `/patient-info`, `/appointments`, `/contact`, `/testimonials`, `/gallery`, `/privacy`, and `POST /api/enquiry`.

## Commands

```bash
npm run dev              # Development server
npm run typecheck        # TypeScript check
npm run build            # Production build
npm run start            # Production server
node qa-playwright.mjs   # Multi-viewport Playwright acceptance & walkthrough capture
```
