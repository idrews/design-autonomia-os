# Extraction Notes · Referências v2.0

Fonte: `Arquivo.zip` recebido em 23/Mai/2026.
11 imagens PNG (ChatGPT generated) catalogadas como `ref-01.png` … `ref-11.png`.

---

## ref-01 · Símbolo · Cubo light
- **Categoria:** Brand · símbolo principal
- **Estilo:** Cubo 3×3×3 de vidro/cristal transparente
- **Fundo:** Claro (paper)
- **Iluminação:** Suave, top-light, reflexos sutis nas arestas
- **Uso:** Hero light, signatures, favicons

## ref-02 · Símbolo · Cubo dark glow
- **Categoria:** Brand · símbolo principal (dark)
- **Estilo:** Mesmo cubo, fundo preto profundo, **glow branco** nas arestas internas
- **Reflexo no piso:** Sutil, dá fisicalidade ao objeto
- **Uso:** Hero dark, telas de loading, splash screens

## ref-03 · Símbolo · Cubo light (variante de escala)
- Duplicata operacional do ref-01 em outro tamanho

## ref-04 · Spec sheet · Design System DARK
- **Header:** "CMV · SISTEMA VISUAL · REFERÊNCIA DE DESIGN"
- **Filosofia:** "CLAREZA MÍNIMA VIÁVEL" como manifesto central
- **Tipografia:** Sample "Aa OPENWORK" (geometric sans editorial)
- **Paleta:** Monocromática radical — preto puro + escala ink + branco
- **Botões:** 3-4 variantes (primary dark, secondary outline, ghost)
- **Cards:** Estatísticos + textuais
- **Section:** "O CUBO COMO METÁFORA" (cubo + dados ao redor)
- **Gráficos:** Mini-charts (line, bar, area, sparkline)
- **Components:** badges, chips, status pills
- **Grid:** 12-col implícito

## ref-05 · Spec sheet · Design System LIGHT
- Mesma estrutura do ref-04 em fundo claro
- **Footnote:** "CMV SANS" como nome do typeface
- **Botão CTA:** "APLICAR CMV" (call-to-action)
- **Hairlines** muito presentes como divisores
- **Estratégia:** Section "ESTRATÉGIA QUE SERVE CLAREZA"

## ref-06 · Aplicação · Dashboard DARK
- **Header:** "CMV · DATA & METRICS / ASSET SYSTEM"
- **Hero metric:** R$ 8.742.391
- **Layout:** ~18 widgets em grid denso
- **Charts identificados:**
  - Line chart (evolução de receita, com candlestick-like markers)
  - Bar chart (vendas por dia)
  - Donut (distribuição por categoria)
  - Donut (composição de receita)
  - Gauge semicircular (Performance 68%)
  - Progress ring (Meta 72%)
  - Big number (Uptime 99.8%)
  - Scatter plot (downloads × conversões)
  - Data table (tabela densa)
- **Annotations:** Ticks mono em todos os eixos, labels uppercase
- **Toggle no header:** "BLACK & WHITE" / "GLASSMORPHISM" (sugere modos visuais)

## ref-07 · Aplicação · Dashboard LIGHT
- Espelha ref-06 em modo claro
- Toggle: "LIGHT THEME" / "GLASSMORPHISM" / "DATA SYSTEM"
- Mesmos widgets, contraste invertido

## ref-08 · Biblioteca · Advanced Chart Visuals DARK
- **Header:** "ADVANCED CHART VISUALS · COMPONENTES DE GRÁFICOS PRONTOS PARA USO"
- **20+ tipos catalogados em grid 4-col:**
  1. Line chart
  2. Area chart
  3. Bar chart (vertical)
  4. Horizontal bar chart
  5. Stacked bar chart
  6. Area + line combo
  7. Donut chart
  8. Pie chart (segmented)
  9. Scatter plot
  10. Dot plot
  11. Bubble chart
  12. Radar chart (poligonal)
  13. Waterfall chart
  14. Heatmap (calendar)
  15. Funnel chart (4 etapas)
  16. Sparkline tiles
  17. Pyramid chart
  18. Cone chart
  19. Gauge semicircular
  20. Progress ring
  21. Box plot / candle
  22. Bell curve / distribution
- **Estilo:** Cada widget tem header, body, legend padronizados

## ref-09 · Biblioteca · Metrics & Statistics LIGHT
- **Header:** "METRICS, KPIS, DASHBOARDS & STATISTICS COMPONENTS"
- KPI cards com sparklines (mesmos dados R$ 8.742.391 etc)
- Gauges em sequência (72%, 99.8%, 4.6 rating)
- Big number tiles (1.482, 16.78, 23 etc)
- Mini-table com performance ranking
- Stat groups (4-col grid)

## ref-10 · Ilustrações · Data Sculptures isométricas
- **10 ícones 3D**, cada um construído com:
  - Cubos pretos como blocos primários
  - Partículas/data points pontilhados ao redor
  - Wireframe lines conectoras
- **Tipos identificados:**
  1. Bar chart sculpture
  2. Scatter cube cluster
  3. Pie chart 3D
  4. Single cube
  5. Funnel / inverted pyramid
  6. Distributed dots (scatter)
  7. Gears (mechanism)
  8. Network node (cubo central + conexões)
  9. Pulse / heartbeat
  10. Bell curve distribution
- **Uso futuro:** Hero illustrations, section dividers, slide deck imagery

## ref-11 · Biblioteca · Backgrounds & Patterns
- **4 categorias:**
  - **Data backgrounds:** 6 backgrounds com noise/grid sutil
  - **Technical patterns:** 6 padrões (constellations, dots, isobars, contour, grid)
  - **Infographic elements:** Sliders, big numbers, progress bars, rating stars, custom chips
  - **Hero background panels:** 6 panels para hero sections (waveform, mesh, particles, network)
- **Uso:** Texturas, hero backgrounds, dividers, decorative anchors

---

## Síntese estética

**"Editorial × Engineering"**

- **Editorial:** tipografia monumental, hierarquia clara, hairlines como divisores, vasto whitespace
- **Engineering:** anotações técnicas (ticks, measurement marks, corner brackets), telemetria HUD, grid sistemático, data-density alta
- **Material:** cubo de cristal como ancoragem temática — translúcido, geométrico, modular
- **Color:** monocromia radical (preto + branco + ink scale). Saturação 0. Sem cores estatísticas.

## Referências cruzadas (analogia)

- **Linear.app** — clareza minimalista
- **Stripe Press** — editorial sans monumental
- **Vercel / Geist** — geometric editorial sans
- **DeepMind / Anthropic** — paleta neutra + ilustração técnica
- **Bloomberg Terminal** — densidade de dados
- **Mies van der Rohe** — "menos é mais" aplicado ao digital

## Decisões herdadas para v2.0

1. **Marca:** AUTONOM.IA é a empresa · **CMV é o método/serviço de Igor** (vertical)
2. **Paleta:** Mono radical como default + **toggle Color opcional** (filosofia v1.1 preservada)
3. **Tipografia:** Substituir Instrument Serif por **Geist Sans** (aproximação de OPENWORK)
4. **Símbolo:** Cubo 3×3×3 vetorial em 4 variantes (light · dark glow · wireframe · data-points)
5. **Charts:** Biblioteca expandida de 6 → 20+ tipos
6. **Patterns:** Sistema HUD novo (backgrounds técnicos + anotações)
7. **Illustrations:** 10 data sculptures isométricas em SVG
