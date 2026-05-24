// Brand: Logo, Imagery, Icons, Motion, Voice, Behavior

function Logo() {
  return (
    <div style={{ padding: 0, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ padding: '48px 48px 24px' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>13 · Logo</div>
        <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>The wordmark.</h2>
      </div>

      {/* Primary light */}
      <div style={{ padding: '40px 48px 48px', borderTop: `1px solid ${TOKENS.line}`, borderBottom: `1px solid ${TOKENS.line}`, background: TOKENS.white }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 64, letterSpacing: -2, lineHeight: 1 }}>
          Autonom<span style={{ fontFamily: FONTS.mono, fontSize: 52, fontWeight: 500, verticalAlign: 'baseline' }}>.IA</span>
        </div>
        <div style={{ marginTop: 16, fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40 }}>Primary · Light</div>
      </div>

      {/* Dark */}
      <div style={{ padding: '40px 48px 48px', background: TOKENS.ink, color: TOKENS.paper }}>
        <div style={{ fontFamily: FONTS.display, fontSize: 64, letterSpacing: -2, lineHeight: 1 }}>
          Autonom<span style={{ fontFamily: FONTS.mono, fontSize: 52, fontWeight: 500 }}>.IA</span>
        </div>
        <div style={{ marginTop: 16, fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20 }}>Inverse · Dark</div>
      </div>

      {/* Mark sizes */}
      <div style={{ padding: 48 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 16 }}>Sizes</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 40, flexWrap: 'wrap' }}>
          {[48, 28, 18, 14].map((s) => (
            <div key={s}>
              <div style={{ fontFamily: FONTS.display, fontSize: s, letterSpacing: s * -0.03, lineHeight: 1 }}>
                Autonom<span style={{ fontFamily: FONTS.mono, fontSize: s * 0.82, fontWeight: 500 }}>.IA</span>
              </div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink40, marginTop: 6 }}>{s}px</div>
            </div>
          ))}
        </div>
      </div>

      {/* Monogram */}
      <div style={{ padding: '0 48px 48px' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 16 }}>Monogram</div>
        <div style={{ display: 'flex', gap: 16 }}>
          {[96, 64, 40].map((s) => (
            <div key={s} style={{ width: s, height: s, background: TOKENS.ink, color: TOKENS.paper, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTS.display, fontSize: s * 0.55, letterSpacing: -1 }}>A.</div>
          ))}
          <div style={{ width: 64, height: 64, border: `1px solid ${TOKENS.ink}`, color: TOKENS.ink, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONTS.display, fontSize: 36 }}>A.</div>
        </div>
      </div>

      {/* Clear space */}
      <div style={{ padding: '0 48px 48px' }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 16 }}>Clear space · x = cap height</div>
        <div style={{ background: TOKENS.paper90, padding: 40, display: 'inline-block', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 20, border: `1px dashed ${TOKENS.ink40}` }} />
          <div style={{ fontFamily: FONTS.display, fontSize: 40, letterSpacing: -1.2, position: 'relative' }}>
            Autonom<span style={{ fontFamily: FONTS.mono, fontSize: 32, fontWeight: 500 }}>.IA</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function Imagery() {
  const Tile = ({ label, ratio = '1 / 1', style: s }) => (
    <div style={{ aspectRatio: ratio, background: `repeating-linear-gradient(135deg, ${TOKENS.ink10} 0 1px, transparent 1px 8px), ${TOKENS.paper90}`, border: `1px solid ${TOKENS.line}`, display: 'flex', alignItems: 'flex-end', padding: 12, ...s }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink60, letterSpacing: 0.5 }}>↳ {label}</div>
    </div>
  );

  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>14 · Imagery</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Documentary, not stock.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Black-and-white photography with architectural framing. People shown at work — hands, desks, motion — never posed. Imagery fills edge-to-edge or sits flush against a heading.
      </p>

      <div style={{ marginTop: 28, display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gridTemplateRows: 'auto auto', gap: 8 }}>
        <Tile label="hero / 16:9" style={{ gridColumn: 'span 6', aspectRatio: '16 / 6' }} />
        <Tile label="editorial 3:4" style={{ gridColumn: 'span 2', aspectRatio: '3 / 4' }} />
        <Tile label="portrait 3:4" style={{ gridColumn: 'span 2', aspectRatio: '3 / 4' }} />
        <Tile label="detail 1:1" style={{ gridColumn: 'span 2', aspectRatio: '1 / 1' }} />
      </div>

      <div style={{ marginTop: 32, fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>Treatment rules</div>
      <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: TOKENS.ink60, lineHeight: 1.8 }}>
        <li>Desaturate to pure B&amp;W. No sepia, no duotone.</li>
        <li>Contrast: deep shadows, soft highlights. Never blown out.</li>
        <li>Captions in mono, small caps, below image — never overlaid.</li>
        <li>Subjects in profile or mid-action. No eye-contact portraits.</li>
      </ol>
    </div>
  );
}

function Icons() {
  const Icon = ({ d }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      {d}
    </svg>
  );
  const icons = [
    { n: 'arrow', svg: <><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></> },
    { n: 'plus', svg: <><path d="M12 5v14" /><path d="M5 12h14" /></> },
    { n: 'close', svg: <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></> },
    { n: 'check', svg: <path d="M5 12l4 4 10-10" /> },
    { n: 'search', svg: <><circle cx="11" cy="11" r="6" /><path d="M20 20l-4.35-4.35" /></> },
    { n: 'agent', svg: <><circle cx="12" cy="8" r="3" /><path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" /></> },
    { n: 'doc', svg: <><path d="M7 3h8l4 4v14H7z" /><path d="M15 3v4h4" /></> },
    { n: 'shield', svg: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" /> },
    { n: 'link', svg: <><path d="M10 14a4 4 0 0 1 0-6l3-3a4 4 0 0 1 6 6l-1.5 1.5" /><path d="M14 10a4 4 0 0 1 0 6l-3 3a4 4 0 0 1-6-6l1.5-1.5" /></> },
    { n: 'eye', svg: <><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></> },
    { n: 'settings', svg: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.5 4.5l2 2m11 11l2 2M4.5 19.5l2-2m11-11l2-2" /></> },
    { n: 'menu', svg: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></> },
  ];

  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>15 · Icons</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>24px · 1.5 stroke.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Outlined, never filled. Round caps, round joins. Used sparingly — for affordance, not decoration.
      </p>

      <div style={{ marginTop: 32, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', border: `1px solid ${TOKENS.line}` }}>
        {icons.map((ic, i) => (
          <div key={ic.n} style={{
            padding: 20, background: TOKENS.white, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
            borderRight: (i + 1) % 4 !== 0 ? `1px solid ${TOKENS.line}` : 'none',
            borderBottom: i < icons.length - 4 ? `1px solid ${TOKENS.line}` : 'none',
          }}>
            <Icon d={ic.svg} />
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink60, letterSpacing: 0.5 }}>{ic.n}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 24, fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>Sizes · 16 / 20 / 24 / 32</div>
      <div style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
        {[16, 20, 24, 32].map((s) => (
          <div key={s} style={{ textAlign: 'center' }}>
            <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={TOKENS.ink} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14" /><path d="M13 6l6 6-6 6" />
            </svg>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, color: TOKENS.ink40, marginTop: 6 }}>{s}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Motion() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>16 · Motion</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Short, decisive.</h2>
      <p style={{ fontSize: 13, color: TOKENS.ink60, maxWidth: 380, marginTop: 12, lineHeight: 1.6 }}>
        Motion communicates intent, never mood. Transitions finish before attention shifts. No parallax, no bounce.
      </p>

      <div style={{ marginTop: 32 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>Durations</div>
        <div style={{ border: `1px solid ${TOKENS.line}` }}>
          {[
            ['instant', '80ms', 'Hover, focus, state flip'],
            ['fast', '160ms', 'Dropdowns, tooltips, reveal'],
            ['standard', '240ms', 'Page sections, panels'],
            ['slow', '400ms', 'Route transitions (rare)'],
          ].map(([n, t, u], i, arr) => (
            <div key={n} style={{ display: 'grid', gridTemplateColumns: '100px 80px 1fr', padding: '14px 18px', borderBottom: i < arr.length - 1 ? `1px solid ${TOKENS.ink10}` : 'none', background: TOKENS.white, fontSize: 13 }}>
              <div style={{ fontFamily: FONTS.mono, color: TOKENS.ink60 }}>{n}</div>
              <div style={{ fontFamily: FONTS.mono, color: TOKENS.ink }}>{t}</div>
              <div style={{ color: TOKENS.ink60 }}>{u}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 32 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>Easing</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          {[
            ['standard', 'cubic-bezier(.2,0,0,1)'],
            ['decel', 'cubic-bezier(0,0,.2,1)'],
            ['accel', 'cubic-bezier(.4,0,1,1)'],
            ['linear', 'linear'],
          ].map(([n, c]) => (
            <div key={n} style={{ background: TOKENS.white, border: `1px solid ${TOKENS.line}`, padding: 16 }}>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{n}</div>
              <div style={{ fontFamily: FONTS.mono, fontSize: 11, color: TOKENS.ink40, marginTop: 4 }}>{c}</div>
              <div style={{ marginTop: 14, height: 2, background: TOKENS.ink10, position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: -3, width: 8, height: 8, background: TOKENS.ink }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Voice() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>17 · Voice &amp; tone</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Declarative. Measured.</h2>

      <div style={{ marginTop: 32 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>Principles</div>
        {[
          ['Precise', 'Numbers, time-ranges, qualified claims.'],
          ['Restrained', 'Short sentences. One idea per line.'],
          ['Human', 'Written for a reader, not an audience.'],
          ['Confident', 'No hedging. No disclaimers.'],
        ].map(([h, d], i, arr) => (
          <div key={h} style={{ padding: '18px 0', borderBottom: i < arr.length - 1 ? `1px solid ${TOKENS.ink10}` : 'none', display: 'grid', gridTemplateColumns: '130px 1fr', gap: 16 }}>
            <div style={{ fontFamily: FONTS.display, fontSize: 22, letterSpacing: -0.3 }}>{h}</div>
            <div style={{ fontSize: 14, color: TOKENS.ink60, lineHeight: 1.5 }}>{d}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 32 }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 12 }}>Do / Don't</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0, border: `1px solid ${TOKENS.line}` }}>
          <div style={{ padding: 20, background: TOKENS.white, borderRight: `1px solid ${TOKENS.line}` }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 10 }}>+ Do</div>
            <p style={{ margin: 0, fontFamily: FONTS.display, fontSize: 18, lineHeight: 1.35, letterSpacing: -0.3 }}>“Autonom.IA reviews 2,400 documents per hour.”</p>
          </div>
          <div style={{ padding: 20, background: TOKENS.paper90 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 10 }}>− Don't</div>
            <p style={{ margin: 0, fontFamily: FONTS.display, fontSize: 18, lineHeight: 1.35, letterSpacing: -0.3, textDecoration: 'line-through', textDecorationColor: TOKENS.ink40 }}>“Unleash revolutionary AI that transforms your workflow!”</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Behavior() {
  return (
    <div style={{ padding: 48, background: TOKENS.paper, height: '100%', fontFamily: FONTS.body, color: TOKENS.ink, overflow: 'auto' }}>
      <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink40, marginBottom: 8 }}>18 · Behavior</div>
      <h2 style={{ fontFamily: FONTS.display, fontSize: 44, fontWeight: 400, lineHeight: 1, margin: 0, letterSpacing: -1 }}>Component rules.</h2>

      <div style={{ marginTop: 32 }}>
        {[
          ['Focus', 'Always visible. 2px outline, 2px offset. Never removed.'],
          ['Hover', 'Subtle — underline, opacity, or fill shift. No scale, no shadow bloom.'],
          ['Loading', 'Show structure first (skeleton rules). Spinners only over ≥1s operations.'],
          ['Empty', 'A single sentence. Mono label + serif headline. No illustrations.'],
          ['Error', 'Ink on paper. No red. Label the field, not the page.'],
          ['Keyboard', 'Every interactive surface is Tab-reachable and Enter/Space-activatable.'],
        ].map(([h, d], i, arr) => (
          <div key={h} style={{ padding: '20px 0', borderBottom: i < arr.length - 1 ? `1px solid ${TOKENS.ink10}` : `1px solid ${TOKENS.ink10}`, display: 'grid', gridTemplateColumns: '120px 1fr', gap: 20 }}>
            <div style={{ fontFamily: FONTS.mono, fontSize: 11, letterSpacing: 1.2, textTransform: 'uppercase', color: TOKENS.ink, paddingTop: 2 }}>{h}</div>
            <div style={{ fontSize: 14, color: TOKENS.ink60, lineHeight: 1.55 }}>{d}</div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 32, padding: 20, background: TOKENS.ink, color: TOKENS.paper }}>
        <div style={{ fontFamily: FONTS.mono, fontSize: 10, letterSpacing: 1.5, textTransform: 'uppercase', color: TOKENS.ink20, marginBottom: 10 }}>Empty state · example</div>
        <div style={{ fontFamily: FONTS.display, fontSize: 26, letterSpacing: -0.4, lineHeight: 1.2 }}>No agents yet.</div>
        <div style={{ marginTop: 10, fontSize: 13, color: TOKENS.ink20 }}>Dispatch your first agent to begin.</div>
        <div style={{ marginTop: 18, fontSize: 13, textDecoration: 'underline', textUnderlineOffset: 4 }}>+ New agent</div>
      </div>
    </div>
  );
}

Object.assign(window, { Logo, Imagery, Icons, Motion, Voice, Behavior });
