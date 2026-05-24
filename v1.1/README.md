# AUTONOM.IA Design System · v1.1

> Internal OS platform · Local/personal use · Igor Drews
> v1.1 adds **depth, glass, motion, 3D, and gradients** to the v1.0 monochrome foundation.

---

## What changed from v1.0

| Layer | v1.0 | v1.1 |
|---|---|---|
| **Color** | 11-color warm monochrome | + 3 system feedback colors (alert/positive/focus) |
| **Type** | 8-level scale | unchanged |
| **Spacing** | 4-point rhythm | + named radii scale (sm/md/lg/xl/2xl/3xl/full) |
| **Tokens** | inline (Foundations.jsx + Landing Page) | **centralized in `tokens.css`** |
| **Depth** | flat surfaces | **6 shadow levels** (flat → xl + glow + 2 inset) + inverse depth |
| **Motion** | 4 durations | 5 durations + **6 easing curves** |
| **3D** | none | **perspective tilts**, lift on hover, press feedback |
| **Glass** | none | **2 glass surfaces** (light/dark) with backdrop blur |
| **Gradients** | none | **9 monochrome gradients** (surface/ink/overlay/shimmer) |
| **Components** | static | **interactive states** (hover/press/focus) on all 6 |
| **Canvas** | production-ready | + 3D hover on artboards, glass focus overlay, draggable shadow |

---

## File layout

```
v1.1/
├── tokens.css                       ★ Single source of truth (CSS custom properties)
├── design-canvas.jsx                Figma-like editor (now with 3D viewport)
├── AUTONOM.IA Design System.html   Interactive documentation (8 sections)
├── Landing Page.html                Marketing page (refactored to use tokens.css)
└── components/
    ├── Foundations.jsx              Token definitions + generateTokensCSS()
    ├── Components.jsx               Buttons, Forms, Cards, Nav, Tables, Badges
    ├── Brand.jsx                    Logo, Imagery, Icons, Motion, Voice, Behavior
    └── Effects.jsx                  ★ NEW — Depth, Glass, Motion, 3D, Gradients, Interactive
```

## How to view

Open `AUTONOM.IA Design System.html` in a browser. No build step. All deps via CDN.

The **Effects** section at the bottom is new in v1.1 — scroll right to see it.

---

## Token reference — quick

### Shadows (warm-tinted blacks)
```css
var(--shadow-flat)     /* hairline */
var(--shadow-sm)       /* resting (cards, buttons) */
var(--shadow-md)       /* raised (hovered buttons) */
var(--shadow-lg)       /* lifted (hovered cards) */
var(--shadow-xl)       /* floating (modals, drags) */
var(--shadow-glow)     /* halo */
var(--shadow-inset-sm) /* pressed feedback */
var(--shadow-inv-md)   /* dark surface depth */
```

### Easing curves
```css
var(--ease-smooth)    /* DEFAULT — Material smooth */
var(--ease-entrance)  /* bouncy in — modals, toasts */
var(--ease-exit)      /* quick out — dismissals */
var(--ease-elastic)   /* spring — focus rings */
var(--ease-decel)     /* drop-ins from above */
var(--ease-accel)     /* fly-aways */
```

### Durations
```css
var(--duration-instant)   /* 80ms — color shifts */
var(--duration-fast)      /* 160ms — small UI */
var(--duration-normal)    /* 240ms — DEFAULT */
var(--duration-slow)      /* 400ms — large moves */
var(--duration-glacial)   /* 640ms — atmospheric */
```

### 3D transforms
```css
var(--perspective)        /* perspective(1200px) */
var(--tilt-subtle)        /* 1° rotation */
var(--tilt-medium)        /* 3° rotation */
var(--lift-sm)            /* -2px translateY */
var(--lift-md)            /* -4px translateY */
var(--press-sm)           /* +1px translateY + scale 0.99 */
```

### Glass
```css
background: var(--glass-light);
backdrop-filter: var(--glass-blur);
border: var(--glass-border);
```

### Gradients (preserve monochrome)
```css
var(--gradient-surface-light) /* cards */
var(--gradient-ink-deep)      /* dark hero */
var(--gradient-overlay-radial)/* spotlight */
var(--gradient-shimmer)       /* loading */
```

---

## Patterns

### Card with depth + lift
```css
.card {
  background: var(--white);
  border: 1px solid var(--line);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-sm);
  transition: all var(--duration-normal) var(--ease-smooth);
}
.card:hover {
  box-shadow: var(--shadow-lg);
  transform: var(--lift-md);
}
```

### Button with press feedback
```css
.btn {
  box-shadow: var(--shadow-sm);
  transition: all var(--duration-normal) var(--ease-smooth);
}
.btn:hover { box-shadow: var(--shadow-md); transform: var(--lift-sm); }
.btn:active { box-shadow: var(--shadow-inset-sm); transform: var(--press-sm); }
```

### Modal with glass backdrop
```css
.modal-backdrop {
  background: var(--glass-dark);
  backdrop-filter: var(--glass-blur);
}
.modal-content {
  background: var(--white);
  box-shadow: var(--shadow-xl);
  animation: slide-up 320ms var(--ease-entrance);
}
```

### Featured card with 3D
```css
.hero-card {
  perspective: 1200px;
  transform-style: preserve-3d;
  transition: transform var(--duration-slow) var(--ease-smooth);
}
.hero-card:hover {
  transform: var(--tilt-subtle) var(--lift-md);
  box-shadow: var(--shadow-xl);
}
```

---

## Design rules (additions to v1.0)

1. **Depth narrates hierarchy.** Don't decorate with shadows — let them imply elevation order: canvas (flat) → cards (sm) → hover (md/lg) → modals (xl).
2. **One curve per intent.** Hover/transition: `--ease-smooth`. Entry: `--ease-entrance`. Focus rings: `--ease-elastic`. Never linear.
3. **3D rotations are reserved.** Only for hover affordance on interactive cards and lift on drags. Never decorative.
4. **Glass surfaces float.** They imply layered context — palettes, dropdowns, focus modes. Not for general surfaces.
5. **Gradients stay monochrome.** They imply curvature or motion. Never introduce hue.

---

## Roadmap

Next on the bench (when desired):

- **Window manager** — multi-window OS chrome (taskbar, z-index focus, keyboard nav)
- **Command palette** — already prototyped in `Effects.jsx GlassMorphism`; wire to canvas
- **System chrome** — top menu bar, status bar
- **Keyboard shortcuts** — ⌘+N, ⌘+D, ⌘+S, ⌘+K
- **Auto-save** — 30s interval, session recovery

These are stepping stones to the OS platform vision. Not blockers; current system stands alone.
