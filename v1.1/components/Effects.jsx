// Effects v1.1 — Depth, Glass, Motion, 3D, Gradients
// Demonstrates the new visual layer of the monochrome system.

// ─── 14 · Depth / Shadow Scale ───────────────────────────
function DepthScale() {
  const levels = [
    { name: 'flat',    shadow: SHADOWS.flat,   label: 'Hairline' },
    { name: 'sm',      shadow: SHADOWS.sm,     label: 'Resting' },
    { name: 'md',      shadow: SHADOWS.md,     label: 'Raised' },
    { name: 'lg',      shadow: SHADOWS.lg,     label: 'Lifted' },
    { name: 'xl',      shadow: SHADOWS.xl,     label: 'Floating' },
    { name: 'glow',    shadow: SHADOWS.glow,   label: 'Halo' },
  ];
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>14 · Depth</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Layers carry meaning.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Six elevation levels. Each step doubles perceived distance from the canvas. Use sparingly — depth narrates hierarchy, never decoration.
      </p>
      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {levels.map((l) => (
          <div key={l.name} style={{ textAlign: 'center' }}>
            <div style={{
              height: 100,
              background: TOKENS.white,
              borderRadius: RADII.md,
              boxShadow: l.shadow,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTS.mono,
              fontSize: 11,
              color: TOKENS.ink60,
            }}>
              shadow-{l.name}
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 9, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40, marginTop: 10 }}>{l.label}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40, padding: 24, background: TOKENS.ink, borderRadius: RADII.lg, color: TOKENS.paper }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, marginBottom: 16 }}>Inverse depth</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {[
            ['inv-sm', SHADOWS.invSm],
            ['inv-md', SHADOWS.invMd],
            ['inv-lg', SHADOWS.invLg],
          ].map(([name, shadow]) => (
            <div key={name} style={{
              height: 70,
              background: GRADIENTS.inkDeep,
              border: `1px solid ${TOKENS.ink60}`,
              borderRadius: RADII.md,
              boxShadow: shadow,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONTS.mono,
              fontSize: 10,
              color: TOKENS.ink20,
            }}>{name}</div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 32, paddingTop: 20, borderTop: `1px solid ${TOKENS.line}`, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40, display: 'flex', justifyContent: 'space-between' }}>
        <span>Inset · pressed</span>
        <span style={{ color: TOKENS.ink60 }}>{SHADOWS.insetSm}</span>
      </div>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ height: 64, borderRadius: RADII.md, background: TOKENS.paper90, boxShadow: SHADOWS.insetSm, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink60 }}>inset-sm</div>
        <div style={{ height: 64, borderRadius: RADII.md, background: TOKENS.paper90, boxShadow: SHADOWS.insetMd, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink60 }}>inset-md</div>
      </div>
    </div>
  );
}

// ─── 15 · Glass Morphism ─────────────────────────────────
function GlassMorphism() {
  return (
    <div style={{
      padding: 48,
      height: '100%',
      fontFamily: FONTS.body,
      color: TOKENS.paper,
      overflow: 'auto',
      position: 'relative',
      background: TOKENS.ink,
      backgroundImage: `
        radial-gradient(circle at 20% 20%, rgba(245,243,238,0.10), transparent 50%),
        radial-gradient(circle at 80% 80%, rgba(245,243,238,0.06), transparent 50%),
        ${GRADIENTS.inkDeep}
      `,
    }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, marginBottom: 8 }}>15 · Glass</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Frosted panels.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink20, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Glass surfaces float above content with subtle backdrop blur. Reserved for overlays, dropdowns, command palette, focus modes.
      </p>

      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        {/* Light glass */}
        <div style={{
          padding: 24,
          background: GLASS.light,
          backdropFilter: GLASS.blur,
          WebkitBackdropFilter: GLASS.blur,
          border: GLASS.border,
          borderRadius: RADII.lg,
          boxShadow: SHADOWS.lg,
          color: TOKENS.ink,
        }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink60, marginBottom: 10 }}>Light glass</div>
          <div style={{ fontFamily: FONTS.display, fontSize: 24, lineHeight: 1.1, letterSpacing: -0.4 }}>Paper-tinted</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink40, marginTop: 16 }}>glass-light · blur 16</div>
        </div>

        {/* Dark glass */}
        <div style={{
          padding: 24,
          background: GLASS.dark,
          backdropFilter: GLASS.blur,
          WebkitBackdropFilter: GLASS.blur,
          border: GLASS.border,
          borderRadius: RADII.lg,
          boxShadow: SHADOWS.invLg,
        }}>
          <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, marginBottom: 10 }}>Dark glass</div>
          <div style={{ fontFamily: FONTS.display, fontSize: 24, lineHeight: 1.1, letterSpacing: -0.4 }}>Ink-tinted</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink40, marginTop: 16 }}>glass-dark · blur 16</div>
        </div>
      </div>

      {/* Floating Command Palette */}
      <div style={{ marginTop: 32 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, marginBottom: 12 }}>Use case · command palette</div>
        <div style={{
          padding: 0,
          background: GLASS.lightSubtle,
          backdropFilter: GLASS.blurStrong,
          WebkitBackdropFilter: GLASS.blurStrong,
          border: GLASS.border,
          borderRadius: RADII.xl,
          boxShadow: SHADOWS.xl,
          overflow: 'hidden',
        }}>
          <div style={{ padding: '14px 18px', borderBottom: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontFamily: FONTS.mono, fontSize: 12, color: TOKENS.paper }}>›</span>
            <span style={{ fontFamily: FONTS.body, fontSize: 13, color: TOKENS.paper }}>open project…</span>
            <span style={{ marginLeft: 'auto', fontFamily: FONTS.mono, fontSize: 9, color: TOKENS.ink40, padding: '2px 6px', border: `1px solid ${TOKENS.ink60}`, borderRadius: 3 }}>⌘K</span>
          </div>
          {['Design Canvas', 'Landing Page', 'AUTONOM.IA System'].map((item, i) => (
            <div key={item} style={{
              padding: '10px 18px',
              fontFamily: FONTS.body,
              fontSize: 12,
              color: i === 0 ? TOKENS.paper : TOKENS.ink20,
              background: i === 0 ? 'rgba(245,243,238,0.06)' : 'transparent',
              display: 'flex',
              justifyContent: 'space-between',
            }}>
              <span>{item}</span>
              <span style={{ fontFamily: FONTS.mono, fontSize: 9, color: TOKENS.ink40 }}>/Users/igor/…</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── 16 · Motion — Easing Curves ─────────────────────────
function MotionCurves() {
  const curves = [
    { name: 'smooth', curve: EASING.smooth, use: 'Default · hover, transitions' },
    { name: 'entrance', curve: EASING.entrance, use: 'Modals, toasts, drawers in' },
    { name: 'exit', curve: EASING.exit, use: 'Dismissals, close' },
    { name: 'elastic', curve: EASING.elastic, use: 'Focus rings, micro-bounces' },
    { name: 'decel', curve: EASING.decel, use: 'Drop-ins from above' },
    { name: 'accel', curve: EASING.accel, use: 'Flies away' },
  ];

  // Visualize curve as a simple cubic-bezier SVG
  const renderCurve = (cssCubic) => {
    // parse cubic-bezier(x1, y1, x2, y2)
    const m = cssCubic.match(/cubic-bezier\(([-\d.]+),\s*([-\d.]+),\s*([-\d.]+),\s*([-\d.]+)\)/);
    if (!m) return null;
    const [, x1, y1, x2, y2] = m.map(Number);
    const W = 80, H = 56;
    // SVG y is inverted, so we flip
    const px = (v) => v * W;
    const py = (v) => H - (v * H);
    return (
      <svg width={W} height={H} viewBox={`-2 -2 ${W + 4} ${H + 4}`}>
        <path d={`M 0 ${H} C ${px(x1)} ${py(y1)} ${px(x2)} ${py(y2)} ${W} 0`} fill="none" stroke={TOKENS.ink} strokeWidth="1.5" />
        <line x1="0" y1={H} x2={W} y2="0" stroke={TOKENS.ink10} strokeWidth="1" strokeDasharray="2 2" />
      </svg>
    );
  };

  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>16 · Motion</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Six curves. One language.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Motion communicates causality. Every transition picks a curve that matches intent — never use linear; never use the same curve everywhere.
      </p>

      <div style={{ marginTop: 36, border: `1px solid ${TOKENS.line}`, borderRadius: RADII.md, overflow: 'hidden', boxShadow: SHADOWS.sm }}>
        {curves.map((c, i) => (
          <div key={c.name} style={{
            display: 'grid',
            gridTemplateColumns: '90px 1fr auto',
            alignItems: 'center',
            padding: '14px 18px',
            background: TOKENS.white,
            borderBottom: i < curves.length - 1 ? `1px solid ${TOKENS.ink10}` : 'none',
            gap: 16,
          }}>
            {renderCurve(c.curve)}
            <div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: TOKENS.ink, fontWeight: 500 }}>ease-{c.name}</div>
              <div style={{ fontSize: 11, color: TOKENS.ink40, marginTop: 2 }}>{c.use}</div>
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 9, color: TOKENS.ink40, textAlign: 'right' }}>
              {c.curve.replace('cubic-bezier', 'cb')}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 32, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40 }}>Durations</div>
      <div style={{ marginTop: 12, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {[
          ['instant', '80ms'],
          ['fast', '160ms'],
          ['normal', '240ms'],
          ['slow', '400ms'],
          ['glacial', '640ms'],
        ].map(([n, ms]) => (
          <div key={n} style={{
            padding: '14px 10px',
            background: TOKENS.white,
            border: `1px solid ${TOKENS.line}`,
            borderRadius: RADII.md,
            textAlign: 'center',
            boxShadow: SHADOWS.flat,
          }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink, fontWeight: 500 }}>{n}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink40, marginTop: 4 }}>{ms}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── 17 · 3D Transforms ──────────────────────────────────
function ThreeDTransforms() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>17 · 3D</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Perspective, not parlor tricks.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        3D rotations are reserved for hover affordance on interactive cards and lift cues on draggable items. Never gratuitous.
      </p>

      <div style={{ marginTop: 40, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
        {[
          { name: 'tilt-subtle', xform: TRANSFORMS.tiltSubtle, label: '1° · 1°' },
          { name: 'tilt-medium', xform: TRANSFORMS.tiltMedium, label: '3° · -3°' },
          { name: 'tilt-strong', xform: TRANSFORMS.tiltStrong, label: '6° · -6°' },
        ].map((t) => (
          <div key={t.name} style={{ perspective: '1200px' }}>
            <div style={{
              height: 140,
              background: TOKENS.white,
              borderRadius: RADII.lg,
              boxShadow: SHADOWS.lg,
              padding: 20,
              transform: t.xform,
              transformStyle: 'preserve-3d',
              transition: `transform ${DURATIONS.normal} ${EASING.smooth}`,
              backgroundImage: GRADIENTS.innerHighlight,
            }}>
              <div style={{ fontFamily: FONTS.display, fontSize: 22, letterSpacing: -0.4 }}>Card</div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 9, color: TOKENS.ink40, marginTop: 6 }}>{t.label}</div>
            </div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40, marginTop: 16, textAlign: 'center' }}>{t.name}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 40, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40 }}>Lift on hover</div>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        {[
          ['lift-sm', TRANSFORMS.liftSm, SHADOWS.md],
          ['lift-md', TRANSFORMS.liftMd, SHADOWS.lg],
          ['lift-lg', TRANSFORMS.liftLg, SHADOWS.xl],
        ].map(([name, lift, shadow]) => (
          <div key={name} style={{
            height: 80,
            background: TOKENS.white,
            borderRadius: RADII.md,
            transform: lift,
            boxShadow: shadow,
            transition: `all ${DURATIONS.normal} ${EASING.smooth}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.mono,
            fontSize: 11,
            color: TOKENS.ink60,
          }}>{name}</div>
        ))}
      </div>

      <div style={{ marginTop: 32, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40 }}>Press feedback</div>
      <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20 }}>
        {[
          ['press-sm', TRANSFORMS.pressSm, SHADOWS.insetSm],
          ['press-md', TRANSFORMS.pressMd, SHADOWS.insetMd],
        ].map(([name, press, shadow]) => (
          <div key={name} style={{
            height: 64,
            background: TOKENS.paper90,
            borderRadius: RADII.md,
            transform: press,
            boxShadow: shadow,
            transition: `all ${DURATIONS.fast} ${EASING.smooth}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: FONTS.mono,
            fontSize: 11,
            color: TOKENS.ink60,
          }}>{name}</div>
        ))}
      </div>
    </div>
  );
}

// ─── 18 · Gradients ──────────────────────────────────────
function GradientLibrary() {
  const all = [
    { name: 'surface-light', value: GRADIENTS.surfaceLight, use: 'Card backgrounds' },
    { name: 'surface-mid', value: GRADIENTS.surfaceMid, use: 'Subtle elevation' },
    { name: 'ink', value: GRADIENTS.ink, use: 'Dark surfaces' },
    { name: 'ink-deep', value: GRADIENTS.inkDeep, use: 'Hero, sidebar' },
    { name: 'overlay-top', value: GRADIENTS.overlayTop, use: 'Scrim from top' },
    { name: 'overlay-bot', value: GRADIENTS.overlayBot, use: 'Scrim from bottom' },
    { name: 'overlay-radial', value: GRADIENTS.overlayRadial, use: 'Spotlight' },
    { name: 'shimmer', value: GRADIENTS.shimmer, use: 'Loading state' },
  ];

  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>18 · Gradients</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Dimension without color.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Gradients stay inside the monochrome family. Their job: imply curvature, depth, or motion — never to introduce hue.
      </p>

      <div style={{ marginTop: 36, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
        {all.map((g) => (
          <div key={g.name} style={{ border: `1px solid ${TOKENS.line}`, borderRadius: RADII.md, overflow: 'hidden', boxShadow: SHADOWS.sm }}>
            <div style={{ height: 80, background: g.value, position: 'relative' }}>
              {g.name === 'shimmer' && (
                <div style={{ height: '100%', width: '100%', background: TOKENS.ink20, backgroundImage: g.value, backgroundSize: '200% 100%', animation: 'shimmer 1.6s infinite' }} />
              )}
            </div>
            <div style={{ padding: '12px 14px', background: TOKENS.white, borderTop: `1px solid ${TOKENS.line}` }}>
              <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink, fontWeight: 500 }}>{g.name}</div>
              <div style={{ fontSize: 11, color: TOKENS.ink40, marginTop: 3 }}>{g.use}</div>
            </div>
          </div>
        ))}
      </div>

      <style>{`@keyframes shimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }`}</style>
    </div>
  );
}

// ─── 19 · Interactive Showcase ───────────────────────────
function InteractiveShowcase() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>19 · Interactive</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Hover to feel it.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Live examples combining shadow, motion, and 3D. Every component below responds to pointer events.
      </p>

      {/* Button row */}
      <div style={{ marginTop: 36, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40, marginBottom: 14 }}>Buttons · hover & press</div>
      <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <button className="fx-btn-primary">Continue →</button>
        <button className="fx-btn-secondary">Cancel</button>
        <button className="fx-btn-ghost">Dismiss</button>
      </div>

      {/* Cards row */}
      <div style={{ marginTop: 40, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40, marginBottom: 14 }}>Cards · lift on hover</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
        {['Designs', 'Documents', 'Projects'].map((t) => (
          <div key={t} className="fx-card">
            <div style={{ fontFamily: FONTS.display, fontSize: 24, letterSpacing: -0.4 }}>{t}</div>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink40, marginTop: 8 }}>12 items</div>
          </div>
        ))}
      </div>

      {/* Input row */}
      <div style={{ marginTop: 40, fontFamily: FONTS.mono, fontSize: 10, textTransform: 'uppercase', letterSpacing: 1.5, color: TOKENS.ink40, marginBottom: 14 }}>Input · focus halo</div>
      <input className="fx-input" type="text" placeholder="Click to focus…" />

      <style>{`
        .fx-btn-primary, .fx-btn-secondary, .fx-btn-ghost {
          font-family: ${FONTS.body};
          font-size: 13;
          font-weight: 500;
          padding: 11px 20px;
          border-radius: 4px;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all ${DURATIONS.normal} ${EASING.smooth};
        }
        .fx-btn-primary {
          background: ${TOKENS.ink};
          color: ${TOKENS.paper};
          border-color: ${TOKENS.ink};
          box-shadow: ${SHADOWS.sm};
        }
        .fx-btn-primary:hover {
          box-shadow: ${SHADOWS.md};
          transform: ${TRANSFORMS.liftSm};
        }
        .fx-btn-primary:active {
          box-shadow: ${SHADOWS.insetSm};
          transform: ${TRANSFORMS.pressSm};
          transition-duration: ${DURATIONS.fast};
        }
        .fx-btn-secondary {
          background: ${TOKENS.white};
          color: ${TOKENS.ink};
          border-color: ${TOKENS.ink};
          box-shadow: ${SHADOWS.flat};
        }
        .fx-btn-secondary:hover {
          box-shadow: ${SHADOWS.sm};
          transform: ${TRANSFORMS.liftSm};
        }
        .fx-btn-secondary:active {
          box-shadow: ${SHADOWS.insetSm};
          transform: ${TRANSFORMS.pressSm};
        }
        .fx-btn-ghost {
          background: transparent;
          color: ${TOKENS.ink};
          border-color: transparent;
        }
        .fx-btn-ghost:hover {
          background: ${TOKENS.paper90};
          transform: ${TRANSFORMS.liftSm};
        }
        .fx-card {
          padding: 24px;
          background: ${TOKENS.white};
          background-image: ${GRADIENTS.surfaceLight};
          border: 1px solid ${TOKENS.line};
          border-radius: 8px;
          box-shadow: ${SHADOWS.sm};
          cursor: pointer;
          transition: all ${DURATIONS.normal} ${EASING.smooth};
        }
        .fx-card:hover {
          box-shadow: ${SHADOWS.lg};
          transform: ${TRANSFORMS.liftMd};
        }
        .fx-input {
          width: 100%;
          padding: 12px 16px;
          font-family: ${FONTS.body};
          font-size: 14px;
          color: ${TOKENS.ink};
          background: ${TOKENS.white};
          border: 1px solid ${TOKENS.line};
          border-radius: 4px;
          box-shadow: ${SHADOWS.flat};
          transition: all ${DURATIONS.normal} ${EASING.smooth};
          outline: none;
        }
        .fx-input:focus {
          border-color: ${TOKENS.ink};
          box-shadow: ${SHADOWS.md}, 0 0 0 3px rgba(42, 90, 170, 0.12);
        }
      `}</style>
    </div>
  );
}

Object.assign(window, { DepthScale, GlassMorphism, MotionCurves, ThreeDTransforms, GradientLibrary, InteractiveShowcase });
