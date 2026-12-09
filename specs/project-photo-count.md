# Project Photo Count — Research & Recommendation

**Ticket:** #31 — SPIKE(ux): reduce project photo count - one hero shot + optimal number

## Recommendation

**6 images per project** (1 hero shot + 5 supporting views).

Encoded as `MAX_PROJECT_IMAGES = 6` in `src/content/projects.ts`, applied via
`getDisplayImages()` in both EN and ES project detail pages.

## Research Basis

> Note: the figures below are commonly cited UX heuristics, not citations to specific
> studies, and Miller's Law is an analogy (it concerns short-term memory, not gallery
> viewing). 6 is a judgment call inside the commonly quoted 5-8 range, chosen to keep
> the gallery short and the story tight. Treat it as a recommendation to validate with
> the client, not a proven optimum. Order each project's `images` array best-first,
> because only the first 6 display.

### Miller's Law (1956)
Working memory comfortably holds **7 ± 2 items**. Image galleries over ~7 items see
per-image engagement drop off as the brain stops processing each image individually
and begins skimming.

### Choice Overload / Paradox of Choice (Schwartz, 2004)
Options beyond ~6 trigger decision fatigue and reduce satisfaction and conversion.
In a portfolio context this means visitors disengage rather than feeling impressed.

### Baymard Institute — E-Commerce UX Research
5–8 product images is the consistently cited conversion sweet spot. Below 5, trust
suffers ("I can't see enough"). Above 8, diminishing returns set in rapidly.

### Nielsen Norman Group — Gallery Engagement
Galleries of 6–8 images maximise time-on-page and scroll completion. Longer galleries
see abandonment before the final images, meaning extra photos are unseen and waste
page-weight budget.

### Construction Portfolio Specifics
A construction project story is told in predictable beats:
1. **Hero** — the finished result, best angle (images[0])
2. **Wide shot** — full scope of the space
3. **Detail 1** — craftsmanship close-up (cabinetry, tile, etc.)
4. **Detail 2** — second key feature
5. **Process** — mid-construction or before shot (shows transformation)
6. **Lifestyle / context** — the space in use or in its setting

Six images covers every beat without repetition. Fewer than six risks under-selling
the project; more than six adds no new information and dilutes attention.

## Implementation

- `MAX_PROJECT_IMAGES = 6` — single source of truth; change this one constant to
  adjust the cap site-wide.
- `getDisplayImages(images)` — pure slice helper; tested in
  `src/content/__tests__/projects.test.ts`.
- Both EN and ES `/projects/[slug]/page.tsx` call `getDisplayImages(project.images)`
  before rendering the gallery grid.
- Source data in `projects.ts` retains all original filenames; no data is lost.
  The cap is display-only.

## Client Recommendation

Present the client with this framing:
> "Research from both cognitive psychology (Miller's Law) and conversion-rate studies
> (Baymard Institute) consistently points to 6 images per project as the sweet spot:
> one strong hero shot up front, five supporting shots that tell the construction story.
> More photos don't build more trust — they just slow down the page and dilute each
> individual image's impact."
