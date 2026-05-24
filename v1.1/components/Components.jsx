// Components v1.1 — Buttons, Forms, Cards, Nav, Tables, Badges
// All components now use depth (shadows), motion (transitions), and 3D (transforms)

// ─── 07 · Buttons (with hover/press/focus) ───────────────
function Buttons() {
  const baseBtn = {
    fontFamily: FONTS.body,
    fontWeight: 500,
    letterSpacing: 0.1,
    border: '1px solid transparent',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 8,
    borderRadius: 4,
    transition: `all ${DURATIONS.normal} ${EASING.smooth}`,
  };

  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>07 · Buttons</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Four variants. Hoverable.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Every button responds with depth-shift, lift, and press feedback. Variant chooses gravity — primary sits heaviest, ghost lightest.
      </p>

      <div style={{ marginTop: 28, padding: '20px 0', borderBottom: `1px solid ${TOKENS.ink10}` }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 14 }}>Primary</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-sm">Continue</button>
          <button className="btn btn-primary btn-md">Continue</button>
          <button className="btn btn-primary btn-lg">Request access <span>→</span></button>
        </div>
      </div>

      <div style={{ padding: '20px 0', borderBottom: `1px solid ${TOKENS.ink10}` }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 14 }}>Secondary</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-secondary btn-sm">Cancel</button>
          <button className="btn btn-secondary btn-md">Cancel</button>
          <button className="btn btn-secondary btn-lg">Learn more <span>→</span></button>
        </div>
      </div>

      <div style={{ padding: '20px 0', borderBottom: `1px solid ${TOKENS.ink10}` }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 14 }}>Ghost · Link</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-ghost btn-md">Dismiss</button>
          <button className="btn btn-ghost btn-md">View all <span>→</span></button>
          <button className="btn btn-link">Read the paper</button>
        </div>
      </div>

      <div style={{ padding: '20px 0', borderBottom: `1px solid ${TOKENS.ink10}` }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 14 }}>States</div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <button className="btn btn-primary btn-md">Default</button>
          <button className="btn btn-primary btn-md state-hover">Hover</button>
          <button className="btn btn-primary btn-md state-press">Pressed</button>
          <button className="btn btn-primary btn-md state-focus">Focus</button>
          <button className="btn btn-primary btn-md state-disabled">Disabled</button>
        </div>
      </div>

      {/* Inverse section */}
      <div style={{ marginTop: 28, padding: 24, background: GRADIENTS.inkDeep, color: TOKENS.paper, borderRadius: RADII.lg, boxShadow: SHADOWS.lg }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, marginBottom: 14 }}>Inverse</div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-primary-inv btn-md">Continue</button>
          <button className="btn btn-secondary-inv btn-md">Cancel</button>
          <button className="btn btn-ghost-inv btn-md">Ghost</button>
        </div>
      </div>

      <style>{`
        .btn { font-family: ${FONTS.body}; font-weight: 500; letter-spacing: 0.1px; border: 1px solid transparent; cursor: pointer; display: inline-flex; align-items: center; gap: 8px; border-radius: 4px; transition: all ${DURATIONS.normal} ${EASING.smooth}; }
        .btn-sm { padding: 7px 14px; font-size: 12px; }
        .btn-md { padding: 11px 20px; font-size: 13px; }
        .btn-lg { padding: 15px 28px; font-size: 14px; }
        .btn-primary { background: ${TOKENS.ink}; color: ${TOKENS.paper}; border-color: ${TOKENS.ink}; box-shadow: ${SHADOWS.sm}; }
        .btn-primary:hover { background: ${TOKENS.ink80}; box-shadow: ${SHADOWS.md}; transform: ${TRANSFORMS.liftSm}; }
        .btn-primary:active { background: ${TOKENS.ink}; box-shadow: ${SHADOWS.insetSm}; transform: ${TRANSFORMS.pressSm}; transition-duration: ${DURATIONS.fast}; }
        .btn-secondary { background: ${TOKENS.white}; color: ${TOKENS.ink}; border-color: ${TOKENS.ink}; box-shadow: ${SHADOWS.flat}; }
        .btn-secondary:hover { background: ${TOKENS.paper}; box-shadow: ${SHADOWS.sm}; transform: ${TRANSFORMS.liftSm}; }
        .btn-secondary:active { box-shadow: ${SHADOWS.insetSm}; transform: ${TRANSFORMS.pressSm}; transition-duration: ${DURATIONS.fast}; }
        .btn-ghost { background: transparent; color: ${TOKENS.ink}; }
        .btn-ghost:hover { background: ${TOKENS.paper90}; transform: ${TRANSFORMS.liftSm}; }
        .btn-ghost:active { background: ${TOKENS.paper80}; transform: ${TRANSFORMS.pressSm}; box-shadow: ${SHADOWS.insetSm}; }
        .btn-link { background: transparent; color: ${TOKENS.ink}; border: none; padding: 0; text-decoration: underline; text-underline-offset: 4px; }
        .btn-link:hover { color: ${TOKENS.ink60}; }
        .state-hover { background: ${TOKENS.ink80} !important; box-shadow: ${SHADOWS.md} !important; transform: ${TRANSFORMS.liftSm}; }
        .state-press { box-shadow: ${SHADOWS.insetSm} !important; transform: ${TRANSFORMS.pressSm}; }
        .state-focus { outline: 2px solid ${TOKENS.focus}; outline-offset: 2px; box-shadow: ${SHADOWS.md}; }
        .state-disabled { background: ${TOKENS.ink20} !important; border-color: ${TOKENS.ink20} !important; cursor: not-allowed; box-shadow: none !important; transform: none !important; }
        .btn-primary-inv { background: ${TOKENS.paper}; color: ${TOKENS.ink}; border-color: ${TOKENS.paper}; box-shadow: ${SHADOWS.invSm}; }
        .btn-primary-inv:hover { background: ${TOKENS.white}; box-shadow: ${SHADOWS.invMd}; transform: ${TRANSFORMS.liftSm}; }
        .btn-secondary-inv { background: transparent; color: ${TOKENS.paper}; border-color: ${TOKENS.paper}; }
        .btn-secondary-inv:hover { background: rgba(245,243,238,0.08); transform: ${TRANSFORMS.liftSm}; }
        .btn-ghost-inv { background: transparent; color: ${TOKENS.paper}; border-color: transparent; }
        .btn-ghost-inv:hover { background: rgba(245,243,238,0.06); }
      `}</style>
    </div>
  );
}

// ─── 08 · Forms (focus halo with shadow) ─────────────────
function Forms() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>08 · Forms</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Inputs with halo.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Underline inputs with a soft inset shadow when resting. On focus, a 3px focus ring blooms and the surface lifts slightly.
      </p>

      <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <label style={{ display: 'block', fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>Email</label>
          <input defaultValue="contact@autonom.ia" className="fld" />
        </div>
        <div>
          <label style={{ display: 'block', fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>Organization</label>
          <input placeholder="Autonom.ia Labs" className="fld" />
        </div>
        <div>
          <label style={{ display: 'block', fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>Role · focused</label>
          <input defaultValue="Head of research" className="fld fld-focused" />
          <div style={{ fontSize: 11, color: TOKENS.ink40, marginTop: 6 }}>Used to tailor onboarding context.</div>
        </div>
        <div>
          <label style={{ display: 'block', fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>Notes</label>
          <textarea rows={3} defaultValue="Looking for autonomous research agents operating on proprietary corpora." className="fld fld-textarea" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
          {[{ l: 'Checkbox · default', c: false }, { l: 'Checkbox · selected', c: true }].map((x) => (
            <div key={x.l} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 16, height: 16, border: `1px solid ${TOKENS.ink}`, background: x.c ? TOKENS.ink : TOKENS.white, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 2, boxShadow: x.c ? SHADOWS.sm : SHADOWS.flat, transition: `all ${DURATIONS.fast} ${EASING.smooth}` }}>
                {x.c && <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke={TOKENS.paper} strokeWidth="1.8" strokeLinecap="round"><path d="M2 5l2 2 4-4" /></svg>}
              </div>
              <span style={{ fontSize: 13 }}>{x.l}</span>
            </div>
          ))}
          {[{ l: 'Radio · default', c: false }, { l: 'Radio · selected', c: true }].map((x) => (
            <div key={x.l} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 16, height: 16, borderRadius: 8, border: `1px solid ${TOKENS.ink}`, display: 'flex', alignItems: 'center', justifyContent: 'center', background: TOKENS.white, boxShadow: x.c ? SHADOWS.sm : SHADOWS.flat, transition: `all ${DURATIONS.fast} ${EASING.elastic}` }}>
                {x.c && <div style={{ width: 8, height: 8, borderRadius: 4, background: TOKENS.ink }} />}
              </div>
              <span style={{ fontSize: 13 }}>{x.l}</span>
            </div>
          ))}
        </div>

        <div>
          <label style={{ display: 'block', fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>Error</label>
          <input defaultValue="not-an-email" className="fld fld-error" />
          <div style={{ fontSize: 11, color: TOKENS.alert, marginTop: 6, fontFamily: FONTS.mono, letterSpacing: 0.5 }}>↳ enter a valid email address</div>
        </div>
      </div>

      <style>{`
        .fld {
          width: 100%;
          padding: 10px 14px;
          font-size: 15px;
          font-family: ${FONTS.body};
          color: ${TOKENS.ink};
          background: ${TOKENS.white};
          border: 1px solid ${TOKENS.line};
          border-radius: 4px;
          outline: none;
          box-shadow: ${SHADOWS.flat};
          transition: all ${DURATIONS.normal} ${EASING.smooth};
        }
        .fld::placeholder { color: ${TOKENS.ink20}; }
        .fld:hover { border-color: ${TOKENS.ink40}; box-shadow: ${SHADOWS.sm}; }
        .fld:focus, .fld-focused {
          border-color: ${TOKENS.ink};
          box-shadow: 0 0 0 3px rgba(42, 90, 170, 0.12), ${SHADOWS.sm};
          transform: ${TRANSFORMS.liftSm};
        }
        .fld-textarea { resize: vertical; line-height: 1.5; padding: 12px 14px; }
        .fld-error { border-color: ${TOKENS.alert}; box-shadow: 0 0 0 3px rgba(194, 69, 59, 0.08); }
      `}</style>
    </div>
  );
}

// ─── 09 · Cards (lift on hover, 3D on hero) ──────────────
function Cards() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>09 · Cards</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Ruled, lifted.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Cards rest at sm-shadow; on hover they rise 4px and gain lg-shadow. Featured cards subtly tilt on hover.
      </p>

      <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 20 }}>
        {/* Editorial card */}
        <article className="card card-editorial">
          <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 20 }}>
            <span>Research · 04</span>
            <span>12 min</span>
          </div>
          <h3 style={{ fontFamily: FONTS.display, fontSize: 28, fontWeight: 400, lineHeight: 1.1, letterSpacing: -0.8, margin: 0 }}>The architecture of autonomous decisions.</h3>
          <p style={{ fontSize: 13, color: TOKENS.ink60, lineHeight: 1.6, marginTop: 12, marginBottom: 0 }}>
            A framework for delegating judgment without abandoning oversight. Directed intelligence, bounded by context.
          </p>
          <div style={{ marginTop: 20, paddingTop: 16, borderTop: `1px solid ${TOKENS.ink10}`, fontSize: 12, display: 'flex', justifyContent: 'space-between', color: TOKENS.ink60 }}>
            <span>M. Andrade</span>
            <span style={{ fontFamily: FONTS.mono, color: TOKENS.ink40 }}>04 · 2026</span>
          </div>
        </article>

        {/* Stat card */}
        <div className="card-stats">
          {[
            ['94%', 'Decision confidence', '+3.2 QoQ'],
            ['12×', 'Faster review cycles', 'vs. manual'],
          ].map(([v, l, s], i) => (
            <div key={l} className="card card-stat" style={{ borderRight: i === 0 ? `1px solid ${TOKENS.line}` : 'none', borderRadius: i === 0 ? '8px 0 0 8px' : '0 8px 8px 0' }}>
              <div style={{ fontFamily: FONTS.display, fontSize: 56, fontWeight: 400, letterSpacing: -2, lineHeight: 0.95 }}>{v}</div>
              <div style={{ fontSize: 12, color: TOKENS.ink60, marginTop: 10 }}>{l}</div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1, textTransform: 'uppercase', color: TOKENS.ink40, marginTop: 6 }}>{s}</div>
            </div>
          ))}
        </div>

        {/* Dark featured card — tilts on hover */}
        <div className="card card-featured">
          <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, marginBottom: 20, position: 'relative', zIndex: 1 }}>Featured</div>
          <h3 style={{ fontFamily: FONTS.display, fontSize: 32, fontWeight: 400, lineHeight: 1.05, letterSpacing: -0.8, margin: 0, position: 'relative', zIndex: 1 }}>Intelligence that moves with your business.</h3>
          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 16, borderTop: `1px solid ${TOKENS.ink60}`, position: 'relative', zIndex: 1 }}>
            <span style={{ fontSize: 12, color: TOKENS.ink20 }}>Whitepaper · 24 pages</span>
            <span style={{ fontSize: 13, textDecoration: 'underline', textUnderlineOffset: 4, color: TOKENS.paper }}>Download →</span>
          </div>
        </div>

        {/* List card */}
        <div className="card card-list">
          <div style={{ padding: '14px 20px', borderBottom: `1px solid ${TOKENS.line}`, fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, display: 'flex', justifyContent: 'space-between' }}>
            <span>Latest activity</span><span>04</span>
          </div>
          {[
            ['Agent dispatched', 'Portfolio review', '2m'],
            ['Document analyzed', 'Q1 earnings', '8m'],
            ['Decision logged', 'Approve · NDA', '1h'],
          ].map((r, i, arr) => (
            <div key={r[0]} className="card-list-row" style={{ borderBottom: i < arr.length - 1 ? `1px solid ${TOKENS.ink10}` : 'none' }}>
              <div>{r[0]}</div>
              <div style={{ color: TOKENS.ink60, fontSize: 12 }}>{r[1]}</div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink40, textAlign: 'right' }}>{r[2]}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .card { background: ${TOKENS.white}; border: 1px solid ${TOKENS.line}; box-shadow: ${SHADOWS.sm}; transition: all ${DURATIONS.normal} ${EASING.smooth}; cursor: pointer; border-radius: 8px; }
        .card:hover { box-shadow: ${SHADOWS.lg}; transform: ${TRANSFORMS.liftMd}; border-color: ${TOKENS.ink20}; }
        .card-editorial { padding: 28px; background-image: ${GRADIENTS.surfaceLight}; }
        .card-stats { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
        .card-stat { padding: 24px; }
        .card-stat:hover { transform: ${TRANSFORMS.liftSm}; }
        .card-featured { background: ${TOKENS.ink}; color: ${TOKENS.paper}; padding: 28px; background-image: ${GRADIENTS.inkDeep}; position: relative; overflow: hidden; perspective: 1200px; transform-style: preserve-3d; }
        .card-featured::before { content: ''; position: absolute; inset: 0; background: ${GRADIENTS.overlayRadial}; opacity: 0.6; pointer-events: none; transition: opacity ${DURATIONS.normal} ${EASING.smooth}; }
        .card-featured:hover { transform: ${TRANSFORMS.tiltSubtle} translateY(-4px); box-shadow: ${SHADOWS.xl}; }
        .card-featured:hover::before { opacity: 1; }
        .card-list { padding: 0; overflow: hidden; }
        .card-list-row { display: grid; grid-template-columns: 1fr auto 50px; padding: 14px 20px; font-size: 13px; align-items: center; transition: background ${DURATIONS.fast} ${EASING.smooth}; }
        .card-list-row:hover { background: ${TOKENS.paper90}; }
      `}</style>
    </div>
  );
}

// ─── 10 · Navigation (with glass topbar) ─────────────────
function Navigation() {
  return (
    <div style={{ padding: 0, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ padding: '48px 48px 16px' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>10 · Navigation</div>
        <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Sticky, frosted.</h2>
      </div>

      {/* Glass topbar light */}
      <div style={{ marginTop: 16, background: GLASS.light, backdropFilter: GLASS.blur, WebkitBackdropFilter: GLASS.blur, borderTop: `1px solid ${TOKENS.line}`, borderBottom: `1px solid ${TOKENS.line}`, boxShadow: SHADOWS.sm }}>
        <div style={{ padding: '20px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 22, letterSpacing: -0.5 }}>Autonom<span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 500 }}>.IA</span></div>
          <nav style={{ display: 'flex', gap: 32, fontSize: 13 }}>
            <span className="nav-item nav-active">Research</span>
            <span className="nav-item">Products</span>
            <span className="nav-item">Insights</span>
            <span className="nav-item">Company</span>
          </nav>
          <button className="btn btn-secondary btn-sm" style={{ fontFamily: FONTS.body, fontSize: 12, fontWeight: 500, padding: '6px 14px', background: 'transparent', color: TOKENS.ink, border: `1px solid ${TOKENS.ink}`, borderRadius: 4, cursor: 'pointer', transition: `all ${DURATIONS.normal} ${EASING.smooth}` }}>Request access</button>
        </div>
      </div>

      {/* Glass topbar dark */}
      <div style={{ marginTop: 32, background: TOKENS.ink, color: TOKENS.paper, position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: GRADIENTS.overlayRadial, pointerEvents: 'none' }} />
        <div style={{ padding: '20px 48px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 22, letterSpacing: -0.5 }}>Autonom<span style={{ fontFamily: FONTS.mono, fontSize: 18, fontWeight: 500 }}>.IA</span></div>
          <nav style={{ display: 'flex', gap: 32, fontSize: 13 }}>
            <span className="nav-item-dark nav-active-dark">Research</span>
            <span className="nav-item-dark">Products</span>
            <span className="nav-item-dark">Insights</span>
            <span className="nav-item-dark">Company</span>
          </nav>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase' }}>EN · BR</div>
        </div>
      </div>

      {/* Breadcrumbs */}
      <div style={{ marginTop: 32, padding: '0 48px' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>Breadcrumb</div>
        <div style={{ fontFamily: FONTS.mono, fontSize: 12, color: TOKENS.ink60, letterSpacing: 0.3 }}>
          <span className="breadcrumb">Research</span>
          <span style={{ margin: '0 10px', color: TOKENS.ink20 }}>/</span>
          <span className="breadcrumb">Papers</span>
          <span style={{ margin: '0 10px', color: TOKENS.ink20 }}>/</span>
          <span style={{ color: TOKENS.ink }}>Autonomous agents 2026</span>
        </div>
      </div>

      {/* Side nav with raised state */}
      <div style={{ marginTop: 32, padding: '0 48px 48px' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>Side navigation</div>
        <div style={{ border: `1px solid ${TOKENS.line}`, background: TOKENS.white, borderRadius: RADII.md, overflow: 'hidden', boxShadow: SHADOWS.sm }}>
          {[
            ['Overview', false],
            ['Agents', false],
            ['Research methodology', true],
            ['Deployments', false],
            ['Security', false],
          ].map(([label, active], i, arr) => (
            <div key={label} className={`sidenav-row ${active ? 'sidenav-active' : ''}`} style={{ borderBottom: i < arr.length - 1 ? `1px solid ${TOKENS.ink10}` : 'none' }}>
              <span>{label}</span>
              {active && <span style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink40 }}>→</span>}
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .nav-item { color: ${TOKENS.ink60}; cursor: pointer; padding: 4px 0; border-bottom: 1px solid transparent; transition: all ${DURATIONS.fast} ${EASING.smooth}; }
        .nav-item:hover { color: ${TOKENS.ink}; border-bottom-color: ${TOKENS.ink40}; }
        .nav-active { color: ${TOKENS.ink} !important; border-bottom-color: ${TOKENS.ink} !important; padding-bottom: 2px; }
        .nav-item-dark { color: ${TOKENS.ink20}; cursor: pointer; padding: 4px 0; border-bottom: 1px solid transparent; transition: all ${DURATIONS.fast} ${EASING.smooth}; }
        .nav-item-dark:hover { color: ${TOKENS.paper}; border-bottom-color: ${TOKENS.ink40}; }
        .nav-active-dark { color: ${TOKENS.paper} !important; }
        .breadcrumb { cursor: pointer; transition: color ${DURATIONS.fast} ${EASING.smooth}; }
        .breadcrumb:hover { color: ${TOKENS.ink}; }
        .sidenav-row {
          padding: 14px 20px;
          font-size: 13px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: pointer;
          background: transparent;
          transition: all ${DURATIONS.fast} ${EASING.smooth};
          font-weight: 400;
        }
        .sidenav-row:hover { background: ${TOKENS.paper90}; padding-left: 24px; }
        .sidenav-active { background: ${TOKENS.paper90}; font-weight: 500; box-shadow: inset 3px 0 0 ${TOKENS.ink}; }
      `}</style>
    </div>
  );
}

// ─── 11 · Tables (sticky header, row hover) ──────────────
function Tables() {
  const rows = [
    ['A-001', 'Quarterly review', 'Completed', '04 · 18', '—'],
    ['A-002', 'Portfolio rebalance', 'In progress', '04 · 21', '94%'],
    ['A-003', 'Risk assessment', 'In progress', '04 · 22', '71%'],
    ['A-004', 'Document triage', 'Queued', '04 · 23', '—'],
    ['A-005', 'NDA review', 'Awaiting input', '04 · 23', '—'],
  ];
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>11 · Tables</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Hover. Highlight. Read.</h2>

      <div style={{ marginTop: 32, background: TOKENS.white, border: `1px solid ${TOKENS.line}`, borderRadius: RADII.md, overflow: 'hidden', boxShadow: SHADOWS.sm }}>
        <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${TOKENS.line}`, background: GRADIENTS.surfaceLight }}>
          <div style={{ fontFamily: FONTS.display, fontSize: 20, letterSpacing: -0.4 }}>Active agents</div>
          <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink40, letterSpacing: 1, textTransform: 'uppercase' }}>05 rows</div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: TOKENS.paper90 }}>
              {['ID', 'Task', 'Status', 'Updated', 'Confidence'].map((h) => (
                <th key={h} style={{ textAlign: 'left', padding: '12px 20px', fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink60, fontWeight: 500, borderBottom: `1px solid ${TOKENS.line}` }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r[0]} className="tbl-row" style={{ borderBottom: i < rows.length - 1 ? `1px solid ${TOKENS.ink10}` : 'none' }}>
                <td style={{ padding: '14px 20px', fontFamily: FONTS.mono, color: TOKENS.ink60 }}>{r[0]}</td>
                <td style={{ padding: '14px 20px' }}>{r[1]}</td>
                <td style={{ padding: '14px 20px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ width: 6, height: 6, borderRadius: 3, background: r[2] === 'Completed' ? TOKENS.positive : r[2] === 'In progress' ? TOKENS.ink60 : TOKENS.ink20, boxShadow: r[2] === 'Completed' ? `0 0 8px ${TOKENS.positive}` : 'none' }} />
                    {r[2]}
                  </span>
                </td>
                <td style={{ padding: '14px 20px', fontFamily: FONTS.mono, color: TOKENS.ink60 }}>{r[3]}</td>
                <td style={{ padding: '14px 20px', fontFamily: FONTS.mono, color: r[4] === '—' ? TOKENS.ink20 : TOKENS.ink, textAlign: 'right' }}>{r[4]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ padding: '14px 20px', borderTop: `1px solid ${TOKENS.line}`, display: 'flex', justifyContent: 'space-between', fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink40, letterSpacing: 0.5, background: GRADIENTS.surfaceLight }}>
          <span>Showing 1–5 of 23</span>
          <span style={{ cursor: 'pointer' }}>← 01 / 05 →</span>
        </div>
      </div>

      <style>{`
        .tbl-row { transition: background ${DURATIONS.fast} ${EASING.smooth}; cursor: pointer; }
        .tbl-row:hover { background: ${TOKENS.paper90}; }
      `}</style>
    </div>
  );
}

// ─── 12 · Badges (with subtle shadow) ────────────────────
function Badges() {
  const tag = (label, variant) => {
    const styles = {
      solid: { background: TOKENS.ink, color: TOKENS.paper, border: `1px solid ${TOKENS.ink}`, boxShadow: SHADOWS.sm },
      outline: { background: TOKENS.white, color: TOKENS.ink, border: `1px solid ${TOKENS.ink}`, boxShadow: SHADOWS.flat },
      muted: { background: TOKENS.paper90, color: TOKENS.ink60, border: `1px solid ${TOKENS.line}` },
      dot: { background: 'transparent', color: TOKENS.ink, border: 'none', padding: 0 },
      positive: { background: TOKENS.white, color: TOKENS.positive, border: `1px solid ${TOKENS.positive}` },
      alert: { background: TOKENS.white, color: TOKENS.alert, border: `1px solid ${TOKENS.alert}` },
    };
    return (
      <span style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', padding: '4px 10px', display: 'inline-flex', alignItems: 'center', gap: 6, borderRadius: 3, transition: `all ${DURATIONS.fast} ${EASING.smooth}`, ...styles[variant] }}>
        {variant === 'dot' && <span style={{ width: 6, height: 6, borderRadius: 3, background: TOKENS.ink, boxShadow: `0 0 6px ${TOKENS.ink40}` }} />}
        {label}
      </span>
    );
  };

  const Row = ({ label, children }) => (
    <div style={{ padding: '18px 0', borderBottom: `1px solid ${TOKENS.ink10}` }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>{label}</div>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>{children}</div>
    </div>
  );

  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>12 · Badges</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Small caps, hard edges.</h2>

      <Row label="Solid">
        {tag('Live', 'solid')}
        {tag('Beta', 'solid')}
        {tag('Private', 'solid')}
      </Row>
      <Row label="Outline">
        {tag('Research', 'outline')}
        {tag('Whitepaper', 'outline')}
        {tag('Case study', 'outline')}
      </Row>
      <Row label="Muted">
        {tag('Archived', 'muted')}
        {tag('Draft', 'muted')}
        {tag('Internal', 'muted')}
      </Row>
      <Row label="System feedback">
        {tag('Synced', 'positive')}
        {tag('Error', 'alert')}
      </Row>
      <Row label="Status · dot">
        {tag('Active', 'dot')}
        <span style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink60, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: 3, background: TOKENS.ink60 }} />Running
        </span>
        <span style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 6, height: 6, borderRadius: 3, background: TOKENS.ink20 }} />Idle
        </span>
      </Row>
      <Row label="Numeric">
        <span style={{ fontFamily: FONTS.mono, fontSize: 11, padding: '3px 8px', background: TOKENS.ink, color: TOKENS.paper, borderRadius: 3, boxShadow: SHADOWS.sm }}>12</span>
        <span style={{ fontFamily: FONTS.mono, fontSize: 11, padding: '3px 8px', border: `1px solid ${TOKENS.ink}`, borderRadius: 3 }}>+3</span>
        <span style={{ fontFamily: FONTS.mono, fontSize: 11, padding: '3px 8px', background: TOKENS.paper90, border: `1px solid ${TOKENS.line}`, color: TOKENS.ink60, borderRadius: 3 }}>new</span>
      </Row>
    </div>
  );
}

Object.assign(window, { Buttons, Forms, Cards, Navigation, Tables, Badges });
