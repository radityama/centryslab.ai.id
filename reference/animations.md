# Animation inventory

Measured on the public reference homepage on 2026-12-16 with Playwright 1.66 (Chromium 160). The machine-readable version is in `animations.json`.

## Summary

The reference page has **one load animation**, **one hover transition**, and **one instant hover state**. It has no JavaScript animation library, no scroll-linked animation, no IntersectionObserver reveal, no pointer-reactive effect, no idle loop, and no canvas, video, Lottie, sprite, or WebGL layer.

| Area | Trigger | What moves | Timing |
| --- | --- | --- | --- |
| Header, hero, apps, approach, footer, spacer | Page load | `opacity: 0 → 1`, `translateY(12px → 0)` | 700 ms, `cubic-bezier(0.22, 1, 0.36, 1)`, fill `both` |
| Stagger | `:nth-child` | Delays 20, 80, 140, 200, 260, 320 ms | Last section ends at 1020 ms |
| Buttons | Hover | Background `#2d2d2d → #4e4e4e`; text stays white | 200 ms `ease` |
| Active app name link | Hover | Opacity `1 → 0.75` | Instant, no transition |
| Everything else | Hover, focus, active, pointer move, scroll | No change | — |

## Load sequence

1. The document is parsed with inline CSS. Each `.section` starts at `opacity: 0` and `translateY(12px)` because the animation uses `fill-mode: both`.
2. At about 59 ms after document start, six CSS animations are active: header, hero, apps, approach, footer, and the spacer.
3. Each animation waits for its delay, then eases to its final state over 700 ms. The last one (spacer) ends at about 1020 ms.
4. The animations stay in `document.getAnimations()` as `finished` because of `fill: both`. They never replay.
5. The spacer is `display: none` below 768 px. When the viewport becomes 768 px or wider, it enters layout and starts its own delayed animation.

`effect.getTiming().easing` reports `linear`; the real easing is stored on each keyframe as `cubic-bezier(0.22, 1, 0.36, 1)`. The computed `animation-timing-function` is also `cubic-bezier(0.22, 1, 0.36, 1)`.

## Hover and focus

- **Buttons** (header CTA, store buttons, icon link): background transitions from `rgb(45, 45, 45)` to `rgb(78, 78, 78)` over 200 ms with `ease`. At 50 ms the sampled value is `rgb(58, 58, 58)`; at 150 ms it is already `rgb(78, 78, 78)`. Color stays white.
- **Active app name link**: opacity drops to `0.75` immediately. No transition is declared.
- **Pressed state**: no `:active` rule. The hover state remains while pressed.
- **Keyboard focus**: no custom focus rule. Chromium shows its default `outline: auto 1px rgb(16, 16, 16)` with `outline-offset: 1px`.
- **Cards and principle items**: no hover or focus change. They are not interactive.
- **Header on scroll**: static at every 25 px step. No background, blur, border, height, hide/show, opacity, or transform change.

## Scroll, pointer, and idle

- `scroll-behavior: auto`; no smooth scrolling, no scroll snap, no hash links.
- Scroll restoration is the browser default (`auto`). A reload after scrolling to 129 px restored 129 px.
- A 5-second idle check showed no scroll movement.
- A pointer grid sweep over the page produced no new animations and no transforms.
- A MutationObserver during load and scrolling recorded zero class, style, attribute, or child-list changes.

## Reduced motion

At `prefers-reduced-motion: reduce`, `.section { animation: none; }`. All sections are visible immediately with `opacity: 1` and `transform: none`. Hover transitions are not disabled.

## Print and color scheme

- No print stylesheet exists. Print media keeps the same rules.
- No `prefers-color-scheme` rule exists. Light and dark color schemes render identically.
- `theme-color` is `#000000`.

## Clone requirements

The clone must reproduce:

- the same six targets and delays;
- the same 12 px travel, opacity range, 700 ms duration, and cubic-bezier easing;
- the same fill mode and no replay;
- the same 200 ms button background transition;
- the same instant opacity hover on the app name link;
- the same no-op states on cards, principles, header scroll, pointer move, and idle;
- the same reduced-motion override.

The verification harness samples both pages at 10 fps and compares animation timing, keyframes, hover samples, scroll state, and reduced-motion behavior.
