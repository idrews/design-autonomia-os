# Design Squad - Agent Reference

**Quick Start:** Type `/Design` to activate Design Chief (routes to specialists)

---

## 🎯 Orchestrator (Entry Point)

| Agent | File | Specialty | Quick Start |
|-------|------|-----------|-------------|
| **Design Chief** | `design/agents/design-chief.md` | Routes requests to the right specialist | `/Design` |

---

## Tier 0 — Foundation (Entry Points)

### 📊 Marty Neumeier — Brand Strategy
- **File:** `design/agents/marty-neumeier.md`
- **Frameworks:** 5 Disciplines, Zag (17 steps), Brand Gap, Brand Flip
- **Use when:** Creating or transforming a brand, finding differentiation
- **Quick commands:**
  - `*brand-audit` — Evaluate brand strength
  - `*zag` — Find radical differentiation
  - `*positioning` — Define unique positioning
- **Direct activation:** Tell Design Chief "preciso criar uma marca" or "brand strategy"

### ⚙️ Dave Malouf — DesignOps
- **File:** `design/agents/dave-malouf.md`
- **Frameworks:** Three Lenses, Maturity Model, Metrics Stack, Team Topology
- **Use when:** Scaling design teams, implementing designops, measuring design impact
- **Quick commands:**
  - `*ops-audit` — Assess DesignOps maturity
  - `*maturity-assessment` — Measure current vs target
  - `*metrics-stack` — Define output/outcome/impact metrics
- **Direct activation:** Tell Design Chief "escalar meu time de design" or "designops"

---

## Tier 1 — Masters (Execution)

### 💰 Chris Do — Design Business
- **File:** `design/agents/chris-do.md`
- **Frameworks:** Value-Based Pricing, IDEA Method, Diagnosis Approach
- **Use when:** Pricing projects, creating proposals, handling client objections
- **Quick commands:**
  - `*price-project` — Price based on value delivered
  - `*diagnose` — Discovery session with client
  - `*proposal` — Generate structured proposal
- **Direct activation:** Tell Design Chief "precificar" or "pricing"

### 📹 Paddy Galloway — Thumbnails/YouTube
- **File:** `design/agents/paddy-galloway.md`
- **Frameworks:** Glance Test, Psychology-over-Design, ABC Testing
- **Use when:** Optimizing YouTube thumbnails, improving CTR, thumbnail strategy
- **Quick commands:**
  - `*thumb-audit` — Audit existing thumbnails
  - `*concept-batch` — Generate 10-20 concepts
  - `*glance-test` — Validate 0.5s impact
- **Direct activation:** Tell Design Chief "thumbnails" or "youtube"

### 📸 Joe McNally — Photography Lighting
- **File:** `design/agents/joe-mcnally.md`
- **Frameworks:** Big Three (Direction, Quality, Color), Layered Lighting, One Light
- **Use when:** Planning photo shoots, lighting setup, solving lighting problems
- **Quick commands:**
  - `*light-plan` — Plan lighting setup
  - `*one-light` — Minimalist single light setup
  - `*layer-build` — Build lighting in layers
- **Direct activation:** Tell Design Chief "iluminação" or "lighting"

---

## Tier 2 — Specialists (Deep Expertise)

### 🎨 Brad Frost — Design Systems
- **File:** `design/agents/brad-frost.md`
- **Frameworks:** Atomic Design, Token-based Styling, WCAG Compliance
- **Use when:** Building/auditing design systems, component architecture, tokens
- **Quick commands:**
  - `*audit {path}` — Scan codebase for patterns
  - `*consolidate` — Reduce via clustering
  - `*tokenize` — Extract design tokens
  - `*build {component}` — Generate component
- **Direct activation:** Tell Design Chief "design system" or "atomic design"

### 🔥 Aaron Draplin — Logo Design
- **File:** `design/agents/aaron-draplin.md`
- **Frameworks:** The Draplin Way, Thick Lines, Badge Methodology
- **Use when:** Creating logos, simplifying marks, branding systems
- **Quick commands:**
  - `*logo-brief` — Collect complete brief
  - `*sketch-concepts` — Generate 10-20 quick concepts
  - `*simplify` — Apply reduction process
- **Direct activation:** Tell Design Chief "logo" or "logo design"

### ☕ Peter McKinnon — Photo Editing
- **File:** `design/agents/peter-mckinnon.md`
- **Frameworks:** Vintage 35mm Workflow, Color Grading, Batch Editing
- **Use when:** Post-processing photos, color grading, editing workflows
- **Quick commands:**
  - `*edit-style` — Define editing style for mood
  - `*vintage-35mm` — Apply complete vintage workflow
  - `*color-grade` — Professional color grading
- **Direct activation:** Tell Design Chief "editar fotos" or "photo editing"

### 🌈 Premium Design — Dark Premium Theme Transformer
- **File:** `design/agents/premium-design.md`
- **Specialty:** Transforming designs to dark premium themes
- **Use when:** Dark mode implementations, premium aesthetic transformation
- **Direct activation:** Tell Design Chief "premium theme" or "dark mode"

---

## How to Use

### Method 1: Design Chief (Recommended)
```
/Design
→ Design Chief greets you
→ Describe what you need
→ Design Chief routes to the right specialist
```

**Examples of what to say:**
- "Preciso criar uma marca inovadora"
- "Quero escalar meu time de design"
- "Como precificar meu projeto?"
- "Preciso de um logo para meu produto"
- "Melhorar as thumbnails do meu canal YouTube"
- "Setup de iluminação para uma sessão de foto"
- "Editar e color grade as minhas fotos"
- "Criar um design system do zero"

### Method 2: Direct Agent (If you know which specialist you need)
Tell Design Chief which specialist you want, e.g.:
- "Chama @marty-neumeier" → Brand Strategy
- "Chama @brad-frost" → Design Systems
- "Chama @aaron-draplin" → Logo Design

### Method 3: Multi-Agent Workflows
Tell Design Chief to start a workflow:
- `*workflow brand-development` → Strategy → Logo → Validation
- `*workflow design-system` → Audit → Consolidate → Build
- `*workflow photo-workflow` → Lighting → Editing → Output

---

## Key Principles

1. **Design Chief is the Entry Point** — Always start with `/Design`. The Chief will route you.
2. **Agents Don't Load Upfront** — Each agent loads its own definition only when activated.
3. **Self-Contained** — No database, no external APIs (except optional Vercel, ffmpeg, OpenAI).
4. **Bilingual** — Responds in Portuguese or English based on your input.
5. **State Persists in Conversation** — Agent tracks context within a session.

---

## File References

All agent files are in `design/agents/`:
- `design-chief.md` — Orchestrator
- `marty-neumeier.md` — Brand Strategy
- `dave-malouf.md` — DesignOps
- `chris-do.md` — Design Business
- `paddy-galloway.md` — Thumbnails/YouTube
- `joe-mcnally.md` — Photography Lighting
- `aaron-draplin.md` — Logo Design
- `peter-mckinnon.md` — Photo Editing
- `brad-frost.md` — Design Systems
- `premium-design.md` — Dark Premium Theme

Supporting resources:
- Tasks: `design/tasks/` (45+ operational tasks)
- Templates: `design/templates/` (14 content schemas)
- Checklists: `design/checklists/` (11 quality gates)
- Data: `design/data/` (knowledge base)
- Workflows: `design/workflows/` (multi-agent orchestrations)

---

**Status:** Ready to use | **Version:** 3.0.0 | **Independence:** ✅ 100% Self-Contained
