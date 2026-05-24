// Foundations v1.1 — Color, Type, Spacing, Radii, SHADOWS, GLASS, EASING, TRANSFORMS, GRADIENTS
// Single source of truth for all design tokens. Exports CSS custom properties.

// ─── Colors ──────────────────────────────────────────────
const TOKENS = {
  ink: '#0A0A0A',
  ink80: '#1C1A17',
  ink60: '#3A3632',
  ink40: '#6B665F',
  ink20: '#A8A39B',
  ink10: '#D6D1C7',
  paper: '#F5F3EE',
  paper90: '#EDEAE3',
  paper80: '#E2DED5',
  line: '#C9C3B6',
  white: '#FFFFFF',
  // v1.1: System feedback (minimal — only when status truly needed)
  alert: '#C2453B',     // Muted red, fits warm monochrome
  positive: '#3A6B4F',  // Muted green
  focus: '#2A5AAA',     // Muted blue for focus rings
};

const FONTS = {
  display: '"Instrument Serif", "Times New Roman", serif',
  body: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  mono: '"JetBrains Mono", "SF Mono", Menlo, monospace',
};

// ─── v1.1: Depth / Relevo ────────────────────────────────
// Layered shadows for sense of elevation. Warm-tinted blacks.
const SHADOWS = {
  flat:     '0 0 0 1px rgba(10, 10, 10, 0.08)',
  sm:       '0 2px 4px rgba(10, 10, 10, 0.10), 0 1px 2px rgba(10, 10, 10, 0.06)',
  md:       '0 4px 8px rgba(10, 10, 10, 0.12), 0 2px 4px rgba(10, 10, 10, 0.08)',
  lg:       '0 8px 16px rgba(10, 10, 10, 0.15), 0 4px 8px rgba(10, 10, 10, 0.10)',
  xl:       '0 16px 32px rgba(10, 10, 10, 0.18), 0 6px 12px rgba(10, 10, 10, 0.12)',
  glow:     '0 0 24px rgba(10, 10, 10, 0.20)',
  insetSm:  'inset 0 1px 2px rgba(10, 10, 10, 0.10)',
  insetMd:  'inset 0 2px 4px rgba(10, 10, 10, 0.14)',
  // Inverse (for dark surfaces)
  invSm:    '0 2px 4px rgba(0, 0, 0, 0.40), 0 1px 2px rgba(0, 0, 0, 0.30)',
  invMd:    '0 4px 8px rgba(0, 0, 0, 0.45), 0 2px 4px rgba(0, 0, 0, 0.32)',
  invLg:    '0 8px 16px rgba(0, 0, 0, 0.50), 0 4px 8px rgba(0, 0, 0, 0.36)',
};

// ─── v1.1: Glass Morphism ────────────────────────────────
const GLASS = {
  light:    'rgba(245, 243, 238, 0.72)',  // Paper-tinted glass
  lightSubtle: 'rgba(245, 243, 238, 0.40)',
  dark:     'rgba(10, 10, 10, 0.60)',     // Ink-tinted glass
  darkSubtle: 'rgba(10, 10, 10, 0.30)',
  border:   '1px solid rgba(255, 255, 255, 0.08)',
  borderDark: '1px solid rgba(10, 10, 10, 0.10)',
  blur:     'blur(16px) saturate(140%)',
  blurStrong: 'blur(24px) saturate(160%)',
};

// ─── v1.1: Motion — Durations & Easing ───────────────────
const DURATIONS = {
  instant: '80ms',
  fast:    '160ms',
  normal:  '240ms',
  slow:    '400ms',
  glacial: '640ms',
};

const EASING = {
  smooth:   'cubic-bezier(0.4, 0, 0.2, 1)',           // Material smooth — default
  entrance: 'cubic-bezier(0.34, 1.56, 0.64, 1)',      // Bouncy in
  exit:     'cubic-bezier(0.20, 0, 0.80, 0.10)',      // Quick out
  elastic:  'cubic-bezier(0.175, 0.885, 0.32, 1.275)',// Spring
  decel:    'cubic-bezier(0.0, 0, 0.2, 1)',           // Decelerate
  accel:    'cubic-bezier(0.4, 0, 1, 1)',             // Accelerate
};

// ─── v1.1: 3D Transforms ─────────────────────────────────
const TRANSFORMS = {
  perspective:    'perspective(1200px)',
  perspectiveNear: 'perspective(800px)',
  tiltSubtle:     'perspective(1200px) rotateX(1deg) rotateY(1deg)',
  tiltMedium:     'perspective(1200px) rotateX(3deg) rotateY(-3deg)',
  tiltStrong:     'perspective(800px) rotateX(6deg) rotateY(-6deg)',
  liftSm:         'translateY(-2px)',
  liftMd:         'translateY(-4px)',
  liftLg:         'translateY(-8px)',
  pressSm:        'translateY(1px) scale(0.99)',
  pressMd:        'translateY(0) scale(0.97)',
};

// ─── v1.1: Gradients (preserves monochrome, adds dimension) ────
const GRADIENTS = {
  surfaceLight: 'linear-gradient(135deg, #F5F3EE 0%, #EBE8E0 100%)',
  surfaceMid:   'linear-gradient(135deg, #EDEAE3 0%, #E2DED5 100%)',
  ink:          'linear-gradient(135deg, #0A0A0A 0%, #1C1A17 100%)',
  inkDeep:      'linear-gradient(135deg, #1C1A17 0%, #3A3632 100%)',
  overlayTop:   'linear-gradient(to bottom, rgba(10,10,10,0.08), transparent)',
  overlayBot:   'linear-gradient(to top, rgba(10,10,10,0.12), transparent)',
  overlayRadial:'radial-gradient(circle at 50% 0%, rgba(245,243,238,0.20), transparent 70%)',
  shimmer:      'linear-gradient(90deg, transparent, rgba(245,243,238,0.18), transparent)',
  innerHighlight:'linear-gradient(180deg, rgba(255,255,255,0.06), transparent 30%)',
};

// ─── v1.1: Radii ─────────────────────────────────────────
const RADII = {
  none: 0,
  sm: 2,
  md: 4,
  lg: 8,
  xl: 12,
  '2xl': 16,
  '3xl': 24,
  full: 9999,
};

// ─── v1.1: Spacing (4-point rhythm) ──────────────────────
const SPACING = {
  0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64, 24: 96,
};

// ─── v1.1: Token CSS Map Generator ───────────────────────
function getTokensCSSMap() {
  return {
    // Colors
    '--ink': TOKENS.ink,
    '--ink-80': TOKENS.ink80,
    '--ink-60': TOKENS.ink60,
    '--ink-40': TOKENS.ink40,
    '--ink-20': TOKENS.ink20,
    '--ink-10': TOKENS.ink10,
    '--paper': TOKENS.paper,
    '--paper-90': TOKENS.paper90,
    '--paper-80': TOKENS.paper80,
    '--line': TOKENS.line,
    '--white': TOKENS.white,
    '--alert': TOKENS.alert,
    '--positive': TOKENS.positive,
    '--focus-color': TOKENS.focus,

    // Semantic aliases (decouples components from raw scale)
    '--color-foreground': TOKENS.ink,
    '--color-body': TOKENS.ink60,
    '--color-secondary': TOKENS.ink40,
    '--color-muted': TOKENS.ink20,
    '--color-divider': TOKENS.ink10,
    '--color-border': TOKENS.line,
    '--color-canvas': TOKENS.paper,
    '--color-surface': TOKENS.paper90,
    '--color-card': TOKENS.white,

    // Shadows
    '--shadow-flat': SHADOWS.flat,
    '--shadow-sm': SHADOWS.sm,
    '--shadow-md': SHADOWS.md,
    '--shadow-lg': SHADOWS.lg,
    '--shadow-xl': SHADOWS.xl,
    '--shadow-glow': SHADOWS.glow,
    '--shadow-inset-sm': SHADOWS.insetSm,
    '--shadow-inset-md': SHADOWS.insetMd,
    '--shadow-inv-sm': SHADOWS.invSm,
    '--shadow-inv-md': SHADOWS.invMd,
    '--shadow-inv-lg': SHADOWS.invLg,

    // Glass
    '--glass-light': GLASS.light,
    '--glass-light-subtle': GLASS.lightSubtle,
    '--glass-dark': GLASS.dark,
    '--glass-dark-subtle': GLASS.darkSubtle,
    '--glass-border': GLASS.border,
    '--glass-border-dark': GLASS.borderDark,
    '--glass-blur': GLASS.blur,
    '--glass-blur-strong': GLASS.blurStrong,

    // Durations
    '--duration-instant': DURATIONS.instant,
    '--duration-fast': DURATIONS.fast,
    '--duration-normal': DURATIONS.normal,
    '--duration-slow': DURATIONS.slow,
    '--duration-glacial': DURATIONS.glacial,

    // Easing
    '--ease-smooth': EASING.smooth,
    '--ease-entrance': EASING.entrance,
    '--ease-exit': EASING.exit,
    '--ease-elastic': EASING.elastic,
    '--ease-decel': EASING.decel,
    '--ease-accel': EASING.accel,

    // Transforms
    '--perspective': TRANSFORMS.perspective,
    '--perspective-near': TRANSFORMS.perspectiveNear,
    '--tilt-subtle': TRANSFORMS.tiltSubtle,
    '--tilt-medium': TRANSFORMS.tiltMedium,
    '--tilt-strong': TRANSFORMS.tiltStrong,
    '--lift-sm': TRANSFORMS.liftSm,
    '--lift-md': TRANSFORMS.liftMd,
    '--lift-lg': TRANSFORMS.liftLg,
    '--press-sm': TRANSFORMS.pressSm,
    '--press-md': TRANSFORMS.pressMd,

    // Gradients
    '--gradient-surface-light': GRADIENTS.surfaceLight,
    '--gradient-surface-mid': GRADIENTS.surfaceMid,
    '--gradient-ink': GRADIENTS.ink,
    '--gradient-ink-deep': GRADIENTS.inkDeep,
    '--gradient-overlay-top': GRADIENTS.overlayTop,
    '--gradient-overlay-bot': GRADIENTS.overlayBot,
    '--gradient-overlay-radial': GRADIENTS.overlayRadial,
    '--gradient-shimmer': GRADIENTS.shimmer,
    '--gradient-inner-highlight': GRADIENTS.innerHighlight,

    // Radii
    '--radius-sm': `${RADII.sm}px`,
    '--radius-md': `${RADII.md}px`,
    '--radius-lg': `${RADII.lg}px`,
    '--radius-xl': `${RADII.xl}px`,
    '--radius-2xl': `${RADII['2xl']}px`,
    '--radius-3xl': `${RADII['3xl']}px`,
    '--radius-full': `${RADII.full}px`,

    // Spacing (4-point rhythm)
    '--space-1': `${SPACING[1]}px`,
    '--space-2': `${SPACING[2]}px`,
    '--space-3': `${SPACING[3]}px`,
    '--space-4': `${SPACING[4]}px`,
    '--space-5': `${SPACING[5]}px`,
    '--space-6': `${SPACING[6]}px`,
    '--space-8': `${SPACING[8]}px`,
    '--space-10': `${SPACING[10]}px`,
    '--space-12': `${SPACING[12]}px`,
    '--space-16': `${SPACING[16]}px`,
    '--space-24': `${SPACING[24]}px`,
  };
}

function generateTokensCSS() {
  const map = getTokensCSSMap();
  const vars = Object.entries(map).map(([k, v]) => `  ${k}: ${v};`).join('\n');
  return `:root {\n${vars}\n}\n`;
}

// ─── Color Palette View ──────────────────────────────────
function ColorPalette() {
  const swatches = [
    { name: 'Ink', hex: '#0A0A0A', var: '--ink', role: 'Primary foreground' },
    { name: 'Ink 80', hex: '#1C1A17', var: '--ink-80', role: 'Surfaces, headings' },
    { name: 'Ink 60', hex: '#3A3632', var: '--ink-60', role: 'Body text' },
    { name: 'Ink 40', hex: '#6B665F', var: '--ink-40', role: 'Secondary' },
    { name: 'Ink 20', hex: '#A8A39B', var: '--ink-20', role: 'Muted, hints' },
    { name: 'Ink 10', hex: '#D6D1C7', var: '--ink-10', role: 'Dividers' },
    { name: 'Line', hex: '#C9C3B6', var: '--line', role: 'Borders' },
    { name: 'Paper 80', hex: '#E2DED5', var: '--paper-80', role: 'Muted surface' },
    { name: 'Paper 90', hex: '#EDEAE3', var: '--paper-90', role: 'Subtle surface' },
    { name: 'Paper', hex: '#F5F3EE', var: '--paper', role: 'Canvas' },
    { name: 'White', hex: '#FFFFFF', var: '--white', role: 'Card' },
  ];
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>01 · Color</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>A monochrome system.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, lineHeight: 1.6, maxWidth: 380, marginTop: 12 }}>
        Warm near-black on warm off-white. Saturation stays below 0.02 across the scale. Contrast comes from type, space, and rule-weight — never hue.
      </p>
      <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 0, border: `1px solid ${TOKENS.line}`, boxShadow: SHADOWS.sm, borderRadius: RADII.md, overflow: 'hidden' }}>
        {swatches.map((s, i) => (
          <div key={s.hex} style={{ display: 'grid', gridTemplateColumns: '56px 1fr auto', alignItems: 'center', borderBottom: i < swatches.length - 1 ? `1px solid ${TOKENS.line}` : 'none', padding: '14px 16px', background: TOKENS.white }}>
            <div style={{ width: 36, height: 36, background: s.hex, border: s.hex === '#FFFFFF' ? `1px solid ${TOKENS.line}` : 'none', borderRadius: RADII.sm, boxShadow: SHADOWS.flat }} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 500 }}>{s.name}</div>
              <div style={{ fontSize: 11, color: TOKENS.ink40, marginTop: 2 }}>{s.role}</div>
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink60, textAlign: 'right' }}>
              <div>{s.hex}</div>
              <div style={{ color: TOKENS.ink40 }}>{s.var}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ColorInverse() {
  return (
    <div style={{ padding: 48, background: TOKENS.ink, height: '100%', fontFamily: FONTS.body, color: TOKENS.paper, overflow: 'auto', backgroundImage: GRADIENTS.overlayRadial }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, marginBottom: 8 }}>02 · Inverse surface</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Dark is the default.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink20, lineHeight: 1.6, maxWidth: 380, marginTop: 12 }}>
        AUTONOM.IA runs dark-first. Light surfaces exist as pauses — long-form reading, forms, documents.
      </p>
      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {[
          ['Paper', TOKENS.paper, 'Foreground'],
          ['Ink 20', TOKENS.ink20, 'Secondary'],
          ['Ink 40', TOKENS.ink40, 'Tertiary'],
          ['Ink 60', TOKENS.ink60, 'Rules'],
        ].map(([n, c, role]) => (
          <div key={n} style={{ padding: 16, border: `1px solid ${TOKENS.ink60}`, borderRadius: RADII.md, boxShadow: SHADOWS.invMd, background: GRADIENTS.inkDeep }}>
            <div style={{ width: '100%', height: 40, background: c, marginBottom: 10, borderRadius: RADII.sm }} />
            <div style={{ fontSize: 12, fontWeight: 500 }}>{n}</div>
            <div style={{ fontSize: 10, color: TOKENS.ink20, fontFamily: FONTS.mono, marginTop: 3 }}>{c}</div>
            <div style={{ fontSize: 11, color: TOKENS.ink20, marginTop: 6 }}>{role}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40, paddingTop: 24, borderTop: `1px solid ${TOKENS.ink60}`, fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', color: TOKENS.ink40, display: 'flex', justifyContent: 'space-between' }}>
        <span>Internal OS · monochrome</span>
        <span>v1.1 · depth + motion</span>
      </div>
    </div>
  );
}

// ─── Typography ──────────────────────────────────────────
function Typography() {
  const scale = [
    { name: 'Display', size: 88, line: 0.96, tracking: -2.2, family: 'display', weight: 400, sample: 'Autonomous.' },
    { name: 'H1', size: 56, line: 1.02, tracking: -1.4, family: 'display', weight: 400, sample: 'Clarity over complexity' },
    { name: 'H2', size: 36, line: 1.15, tracking: -0.6, family: 'display', weight: 400, sample: 'Built for decisions' },
    { name: 'H3', size: 22, line: 1.3, tracking: -0.2, family: 'body', weight: 500, sample: 'Directed intelligence' },
    { name: 'Body L', size: 17, line: 1.55, tracking: 0, family: 'body', weight: 400, sample: 'Editorial rhythm for long prose.' },
    { name: 'Body', size: 14, line: 1.6, tracking: 0, family: 'body', weight: 400, sample: 'The default reading size.' },
    { name: 'Caption', size: 12, line: 1.5, tracking: 0.1, family: 'body', weight: 400, sample: 'Supporting detail, metadata.' },
    { name: 'Label', size: 10, line: 1.2, tracking: 1.8, family: 'mono', weight: 500, sample: 'OVERLINE · LABEL', upper: true },
  ];
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>03 · Type scale</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Serif leads. Sans carries.</h2>
      <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column' }}>
        {scale.map((s, i) => (
          <div key={s.name} style={{ padding: '22px 0', borderTop: i === 0 ? `1px solid ${TOKENS.line}` : 'none', borderBottom: `1px solid ${TOKENS.line}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', color: TOKENS.ink40 }}>
              <span>{s.name}</span>
              <span>{s.family} · {s.size}/{Math.round(s.size * s.line)} · {s.weight}</span>
            </div>
            <div style={{
              fontFamily: FONTS[s.family],
              fontSize: s.size > 44 ? 44 : s.size,
              lineHeight: s.line,
              letterSpacing: s.tracking * 0.8,
              fontWeight: s.weight,
              textTransform: s.upper ? 'uppercase' : 'none',
              color: TOKENS.ink,
            }}>{s.sample}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TypeSpecimen() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>04 · Specimen</div>
      <div style={{ fontFamily: FONTS.display, fontSize: 180, fontWeight: 400, lineHeight: 0.85, letterSpacing: -6, margin: '20px 0 0', textShadow: '0 4px 24px rgba(10,10,10,0.06)' }}>Aa</div>
      <div style={{ fontFamily: FONTS.display, fontSize: 36, fontWeight: 400, marginTop: 8 }}>Instrument Serif</div>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginTop: 6 }}>Display · Regular 400</div>

      <div style={{ marginTop: 40, columns: 2, columnGap: 32, fontSize: 13, lineHeight: 1.65, color: TOKENS.ink60 }}>
        <p style={{ margin: 0 }}>
          The <span style={{ fontFamily: FONTS.display, fontSize: 15, color: TOKENS.ink }}>Instrument Serif</span> specimen sets the editorial tone — a quiet, decisive voice. Sans-serif body carries information density; monospace marks structure.
        </p>
      </div>

      <div style={{ marginTop: 40, borderTop: `1px solid ${TOKENS.line}`, paddingTop: 24 }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 64, letterSpacing: -2 }}>Aa Bb Cc</div>
        <div style={{ fontFamily: FONTS.body, fontSize: 34, marginTop: 12, letterSpacing: -0.5 }}>Aa Bb Cc <span style={{ fontFamily: FONTS.mono, fontSize: 28 }}>0123</span></div>
        <div style={{ marginTop: 20, display: 'flex', gap: 24, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40 }}>
          <span>Inter · 400/500</span>
          <span>·</span>
          <span>JetBrains Mono · 500</span>
        </div>
      </div>
    </div>
  );
}

// ─── Spacing & Grid ──────────────────────────────────────
function SpacingScale() {
  const scale = [2, 4, 8, 12, 16, 24, 32, 48, 64, 96];
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>05 · Spacing</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>A 4-point rhythm.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Every margin, pad, and gap is a multiple of 4. The scale compresses near zero and opens up at the editorial end for generous whitespace.
      </p>
      <div style={{ marginTop: 32 }}>
        {scale.map((s) => (
          <div key={s} style={{ display: 'grid', gridTemplateColumns: '80px 1fr 60px', alignItems: 'center', padding: '10px 0', borderBottom: `1px solid ${TOKENS.ink10}` }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink60 }}>space-{s}</div>
            <div style={{ background: TOKENS.ink, height: 8, width: s, borderRadius: 1 }} />
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink40, textAlign: 'right' }}>{s}px</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40 }}>Radii</div>
      <div style={{ display: 'flex', gap: 16, marginTop: 12 }}>
        {[0, 2, 4, 8, 12, 16].map((r) => (
          <div key={r} style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ width: '100%', height: 48, background: TOKENS.ink, borderRadius: r, boxShadow: SHADOWS.md }} />
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink60, marginTop: 6 }}>{r}px</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function GridLayout() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>06 · Grid</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>12-col · 24px gutters.</h2>
      <div style={{ marginTop: 28, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40, display: 'flex', justifyContent: 'space-between' }}>
        <span>margin 48</span>
        <span>max-width 1280</span>
      </div>
      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 6, height: 180 }}>
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} style={{ background: TOKENS.ink10, position: 'relative', borderRadius: 2, boxShadow: SHADOWS.flat }}>
            <div style={{ position: 'absolute', bottom: 4, left: 2, fontFamily: FONTS.mono, fontSize: 9, color: TOKENS.ink60 }}>{i + 1}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 32, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40 }}>Breakpoints</div>
      <div style={{ marginTop: 12, border: `1px solid ${TOKENS.line}`, borderRadius: RADII.md, overflow: 'hidden', boxShadow: SHADOWS.sm }}>
        {[
          ['xs', '< 640', '4-col'],
          ['sm', '640–1024', '8-col'],
          ['md', '1024–1440', '12-col'],
          ['lg', '1440+', '12-col · wide'],
        ].map((r, i, arr) => (
          <div key={r[0]} style={{ display: 'grid', gridTemplateColumns: '60px 1fr 110px', padding: '12px 14px', borderBottom: i < arr.length - 1 ? `1px solid ${TOKENS.line}` : 'none', fontSize: 12, background: TOKENS.white }}>
            <div style={{ fontFamily: FONTS.mono, color: TOKENS.ink60 }}>{r[0]}</div>
            <div>{r[1]}</div>
            <div style={{ color: TOKENS.ink40, textAlign: 'right', fontFamily: FONTS.mono, fontSize: 11 }}>{r[2]}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

Object.assign(window, {
  TOKENS, FONTS, SHADOWS, GLASS, EASING, DURATIONS, TRANSFORMS, GRADIENTS, RADII, SPACING,
  getTokensCSSMap, generateTokensCSS,
  ColorPalette, ColorInverse, Typography, TypeSpecimen, SpacingScale, GridLayout,
});
