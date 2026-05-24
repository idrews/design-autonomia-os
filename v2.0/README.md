# AUTONOM.IA · Design System v2.0

> **v1.1 continua sendo a oficial.** v2.0 = extensões e novas aplicações.
> Tudo aqui herda os tokens de `../v1.1/tokens.css` via `@import`.

---

## Quickstart

```
Abrir:  v2.0/index.html        ← hub navegável
        v2.0/style-tile.html   ← proposta visual (validação)
```

Nenhum build, nenhum servidor. Tudo HTML+CSS+SVG inline.

## Estrutura

```
v2.0/
├── index.html                       ★ Hub navegável
├── style-tile.html                  ★ Proposta visual (validada)
├── README.md                        este arquivo
├── CHANGELOG.md
│
├── 00-foundations/
│   └── tokens.css                   herda v1.1 + 20 tokens novos (cube, sketch, slide, cc)
│
├── 01-brand/
│   ├── logo-light.png               oficial (do site Autonom.IA)
│   ├── logo-dark.png                oficial dark
│   └── cube.html                    ★ 6 variantes SVG do cubo + 2 lockups
│
├── 02-icons-library/
│   └── sculptures.html              ★ 10 data sculptures (ref-10)
│
├── 03-components/
│   └── kpi-library.html             18 widgets KPI (ref-09)
│
├── 04-patterns/
│   └── patterns.html                32 patterns (ref-11)
│
├── 05-applications/                 ★ 4 aplicações
│   ├── dashboard.html               extensão do v1.1 com cubo + sculptures
│   ├── slides.html                  ★ NOVO · deck de 8 slides
│   ├── command-center.html          ★ NOVO · cockpit ao vivo
│   └── data-report.html             ★ NOVO · relatório editorial
│
└── 09-references/                   PNGs originais + extraction-notes
    ├── ref-01.png … ref-11.png
    └── extraction-notes.md
```

## Inventário de elementos

| Camada | Arquivo | Conteúdo | Origem |
|---|---|---|---|
| **Brand** | `01-brand/cube.html` | 6 variantes do cubo (light / dark glow / atmospheric / sketch / telemetry / monogram) + 2 lockups com wordmark | ref-01 + ref-02 |
| **Icons** | `02-icons-library/sculptures.html` | 10 data sculptures isométricas SVG | ref-10 |
| **Components** | `03-components/kpi-library.html` | 4 KPI cards + 3 gauges + ring + big stat + ranking table + stat indicators | ref-09 |
| **Patterns** | `04-patterns/patterns.html` | 12 backgrounds + 6 técnicos SVG + 8 infographic + 6 hero panels | ref-11 |

## Aplicações

| Aplicação | Status | Descrição |
|---|---|---|
| `dashboard.html` | extensão v1.1 | Painel com cubo no sidebar, módulos com sculptures, toggle mono/color |
| `slides.html` | **NOVO** | Deck editorial 8 slides com keyboard nav (← →), ⌘⇧T para tema |
| `command-center.html` | **NOVO** | Cockpit ao vivo: sidebar de KPIs + cubo central + módulos satélite + feed real-time |
| `data-report.html` | **NOVO** | Relatório executivo editorial print-ready: capa, TOC, 5 seções, charts, tabela, quotes |

## O cubo · 6 variantes

| Variante | Quando usar |
|---|---|
| **Light glass** | Superfície clara · documentos · headers light |
| **Dark glass (glow)** | Hero dark · splash · loading screens |
| **Atmospheric** | Hero monumental · slides de capa |
| **Sketch** | Diagramas · notas explicativas · whiteboards |
| **Telemetry** | HUD · command center · cockpit operacional |
| **Monogram** | Favicon · app icon · sinalização compacta |

Todas geradas em SVG vetorial com:
- **Glass gradients** (linearGradients por face)
- **Sketch filter** (feTurbulence + feDisplacementMap)
- **Glow halo** (radial gradient backdrop)
- **Floating particles** (com `class="u-pulse"`)
- **Edge highlights** (sharp lines com feGaussianBlur)

## Como usar em código

```html
<!-- 1. Importar tokens v2 (que já trazem v1.1 via @import) -->
<link rel="stylesheet" href="00-foundations/tokens.css">

<!-- 2. Usar variáveis CSS normalmente -->
<div style="color: var(--ink); padding: var(--space-4); box-shadow: var(--shadow-md);">
  ...
</div>

<!-- 3. Copiar SVG de qualquer arquivo .html dessa pasta -->
<svg viewBox="-200 -200 400 400">
  <defs>
    <linearGradient id="iceT" ...>...</linearGradient>
    <filter id="sketch"><feTurbulence baseFrequency="0.018" numOctaves="2"/>
      <feDisplacementMap in="SourceGraphic" scale="1.6"/></filter>
  </defs>
  <g color="currentColor">...</g>
</svg>
```

## Decisões herdadas (v1.1)

- **Marca:** AUTONOM.IA
- **CMV:** método/serviço de Igor Drews (texto interno, não marca)
- **Tipografia:** Instrument Serif (display) · Inter (body) · JetBrains Mono (labels)
- **Paleta:** ink scale monocromática (default) + 5 cores estatísticas opcionais
- **Filosofia:** editorial × engineering

## Decisões novas (v2.0)

- **Cubo de cristal:** símbolo oficial em 6 variantes vetoriais
- **Esculturas isométricas:** linguagem ilustrativa do sistema (cubos + partículas)
- **HUD telemétrico:** padrão para command center e dashboards "ao vivo"
- **Editorial print:** data report como peça impressa
- **Slide deck:** template apresentação reutilizável

## Roadmap (opcional)

Próximas extensões possíveis quando quiser:

- **06-charts/** · biblioteca completa de 20+ tipos de gráfico (line, bar, scatter, radar, waterfall, etc) — pode ser feita a partir do ref-08 caso queira recolocá-lo
- **07-applications/** · onboarding flow, email templates, PDF gerado server-side
- **08-motion/** · biblioteca de microinterações (Lottie-like em SVG)
- **brand-kit/** · pacote exportável (PNG · SVG · PDF · social cards)
