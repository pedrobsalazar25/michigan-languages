# Sedes aliadas → carousel on tablet & mobile

## Change
In `src/components/michigan/Allies.tsx`:

1. Import shadcn carousel primitives:
```ts
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
```

2. Extract the existing card markup into a small `AllyCard` sub-component (same JSX, no styling changes).

3. Replace the single grid with two layouts:
   - **`lg:` and up** → keep the existing 3-column grid.
   - **Below `lg`** → render a looping carousel:
     - 1 card per view on mobile, 2 per view on `sm` (≥640px tablets), via `CarouselItem` `basis-full sm:basis-1/2`.
     - `align: "start"`, `loop: true`.
     - Prev/Next buttons docked at the bottom-right under the carousel (not the default absolute side arrows, so they don't overlap cards on narrow screens).

No content, copy, colors, or card styling change — only layout/wrapping.

## Result
- Desktop (`lg+`): unchanged 3-up grid.
- Tablet (`sm`–`md`): swipeable carousel showing 2 cards.
- Mobile (`<sm`): swipeable carousel showing 1 card.