# Fix blurry image in "Quiénes somos"

## Diagnosis
The current image `src/assets/michigan/about.jpg` is only **570×380 px**, but the layout renders it at up to **560 px tall** and full container width. That's why it looks pixelated/upscaled.

## Cheapest option (0 AI credits)
Replace the import with an existing high-resolution asset already in the project. No generation, no upscaling — just a one-line change.

Best candidates already in `src/assets/michigan/`:
- `vision5.jpg` — **1024×603**, landscape, similar aspect ratio to current slot. Best fit.
- `hero-cert.jpg` — **1376×768**, landscape, sharp.
- `curso-michigan-1.jpg` — **1024×1024**, square, also works given the tall card.

Recommendation: **`vision5.jpg`** (closest aspect ratio to the current container, no awkward cropping).

## Change
In `src/components/michigan/About.tsx`:

```ts
// before
import about from "@/assets/michigan/about.jpg";
// after
import about from "@/assets/michigan/vision5.jpg";
```

Nothing else changes — `object-cover` already handles the framing.

## Optional cleanup
Delete the now-unused `src/assets/michigan/about.jpg` to keep the bundle lean.

## Alternatives (more expensive, not recommended)
- AI upscale of `about.jpg` → costs image-generation credits and risks artifacts on faces.
- Generate a new bespoke image → highest cost.

Approve and I'll apply the swap.