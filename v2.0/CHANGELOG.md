# CHANGELOG · AUTONOM.IA Design System

## v2.0 · 23 · Mai · 2026

**Versão extensão. v1.1 continua sendo a oficial.**
Base: `../v1.1/tokens.css` importado via `@import`.

### Adições

**Brand (★ destaque)**
- Logo oficial: PNG light (`logo-light.png`) e dark (`logo-dark.png`) movidos de ref-01/02
- **Cubo SVG vetorial** em 6 variantes:
  - Light glass · Dark glass (glow) · Atmospheric · Sketch · Telemetry · Monogram
- 2 lockups (cubo + wordmark): horizontal light, horizontal dark
- Glass effect (gradients + transparency) + Sketch filter (feTurbulence) + Glow halo

**Icons Library**
- 10 data sculptures isométricas em SVG (extraídas de ref-10):
  Growth bars · Scatter cubes · Pie 3D · Single cube · Funnel · Scatter cluster · Gears · Network · Pulse · Bell curve
- Cada sculpture é componente autocontido, ~1–3KB cada

**Components**
- KPI Library expandida (ref-09): 18 widgets
  - 4 KPI cards com sparkline (Receita / Usuários / Conversão / Ticket médio)
  - 3 semicircular gauges (Performance / Uptime / NPS)
  - 1 progress ring (Meta)
  - 1 big stat panel com sub-divisões (Volume)
  - 1 ranking mini-table (Top 5 performance)
  - 1 stat indicators row (Transações / Tempo / Incidentes)

**Patterns Library**
- 32 patterns (ref-11):
  - 12 data backgrounds (noise · grid · dots · mesh · vignette · spotlight × light/dark)
  - 6 padrões técnicos SVG (constelação · isobars · hex grid · concêntrico · hatch · wave)
  - 8 infographic elements (range slider · big display · conversão · rating · chips · segmented · mini bars · mini donut)
  - 6 hero panels dark (wave · network · spotlight · mesh · constellation · particles)

**Aplicações novas**
- **Dashboard v2.0** · extensão do v1.1 dashboard, agora com:
  - Cubo no sidebar (brand icon)
  - 3 módulos com sculptures (Orquestração · Automação · Telemetria)
  - Gauges row dentro de card
  - Toggle mono/color preservado
- **Slide Deck** · NOVO · 8 slides editoriais com keyboard nav (← →, ⌘⇧T)
- **Command Center** · NOVO · cockpit ao vivo com cubo central + telemetria + feed
- **Data Report** · NOVO · relatório editorial print-ready com capa, TOC, 5 seções

**Foundations**
- `00-foundations/tokens.css` · importa v1.1 + adiciona:
  - Cube tokens (edge stroke, grid stroke, halo blur, glow colors)
  - Sketch config (turbulence frequency, displacement)
  - Slide deck specifics (aspect, padding, type scales)
  - Command center specifics (bg, surface, border, accent)
  - Data report specifics (max-width, prose size, line-height)
  - Utility classes (`.u-float`, `.u-pulse`, `.u-reveal`, `.u-cube-halo`, etc)
  - Reduced-motion respect

**Outros**
- `index.html` · hub navegável com previews de todos os artefatos
- `README.md` · estrutura, uso, quickstart
- `style-tile.html` · proposta visual original que foi validada com nota 9.5

### Não alterado (herdado da v1.1)

- Paleta ink (11 valores)
- Tipografia: Instrument Serif + Inter + JetBrains Mono
- Spacing 4-point
- Depth scale (6 níveis de shadow)
- Easing curves (6)
- Glass morphism (light/dark)
- Toggle Mono ↔ Color

### Migração

Não há quebra. v1.1 continua intacta e operante. v2.0 adiciona em camadas.

Para usar v2.0 em um projeto existente:
1. `<link rel="stylesheet" href="path/to/v2.0/00-foundations/tokens.css">` (já traz v1.1 via @import)
2. Copiar SVG do cubo direto do `01-brand/cube.html`
3. Copiar sculptures direto do `02-icons-library/sculptures.html`
4. Copiar patterns direto do `04-patterns/patterns.html`

---

## v1.1 · 23 · Mai · 2026 · OFICIAL · CONGELADA

Ver `../v1.1/SNAPSHOT.md` e `../v1.1/README.md`.

Conquistas:
- Depth system (6 sombras + inverse)
- Glass morphism
- Motion system (5 durações + 6 easing)
- 3D transforms (perspective, tilt, lift, press)
- Gradient library (9 monocromáticos)
- Dashboard dual-mode (mono ↔ color com toggle, persistência, ⌘⇧T)

---

## v1.0 · Abr · 2026

Versão inicial · monocromia editorial. Base sobre a qual v1.1 evoluiu.
