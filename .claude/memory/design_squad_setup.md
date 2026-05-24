---
name: Design Squad in Claude Code
description: Design Squad activation and usage — 10 specialist agents for all design work
type: project
---

## Design Squad — Ready to Use

This project contains **Design Squad v3.0.0**, a complete team of 10 expert design agents.

### How to Activate

**Type:** `/Design`

This activates **Design Chief** (orchestrator), which:
1. Greets you
2. Waits for your request
3. Routes to the right specialist

### The 10 Agents

**Orchestrator:**
- `@design-chief` — Routes requests to specialists

**Tier 0 (Entry Points):**
- `@marty-neumeier` — Brand strategy, positioning, differentiation
- `@dave-malouf` — DesignOps, team scaling, maturity

**Tier 1 (Masters):**
- `@chris-do` — Design business, pricing, proposals
- `@paddy-galloway` — YouTube thumbnails, CTR optimization
- `@joe-mcnally` — Photography lighting, flash techniques

**Tier 2 (Specialists):**
- `@brad-frost` — Design systems, atomic design, WCAG
- `@aaron-draplin` — Logo design, simplification
- `@peter-mckinnon` — Photo editing, color grading
- `@premium-design` — Dark premium theme transformation

### Quick Routing Examples

Say to Design Chief:
- "Preciso criar uma marca" → @marty-neumeier
- "Escalar meu time de design" → @dave-malouf
- "Como precificar meu projeto?" → @chris-do
- "Preciso de um logo" → @aaron-draplin
- "Melhorar thumbnails do YouTube" → @paddy-galloway
- "Setup de iluminação" → @joe-mcnally
- "Editar e color grade fotos" → @peter-mckinnon
- "Criar design system" → @brad-frost

### Key Files

- **Agents:** `design/agents/*.md` (10 files)
- **Tasks:** `design/tasks/` (45+ operational tasks)
- **Templates:** `design/templates/` (14 schemas)
- **Checklists:** `design/checklists/` (11 quality gates)
- **Reference:** `.claude/design-squad.md` (complete agent guide)

### Important Notes

1. **100% Independent** — No database, no external APIs, 100% filesystem-based
2. **Bilingual** — Responds in Portuguese or English
3. **State Persists** — Agents remember context within a conversation session
4. **Design Chief Routes** — Never activate agents directly; use Design Chief to route

### Agent Commands

Each agent has specialized commands (starting with `*`):
- `*brand-audit`, `*zag`, `*positioning` (Marty Neumeier)
- `*ops-audit`, `*maturity-assessment`, `*scale-design` (Dave Malouf)
- `*price-project`, `*proposal`, `*diagnose` (Chris Do)
- `*logo-brief`, `*sketch-concepts`, `*simplify` (Aaron Draplin)
- `*thumb-audit`, `*glance-test`, `*ab-strategy` (Paddy Galloway)
- `*light-plan`, `*one-light`, `*layer-build` (Joe McNally)
- `*edit-style`, `*vintage-35mm`, `*color-grade` (Peter McKinnon)
- `*audit {path}`, `*consolidate`, `*tokenize`, `*build {component}` (Brad Frost)

See `.claude/design-squad.md` for the complete reference.

**Why:** Design Squad is fully installed and configured in this Claude Code session. You can activate any agent through Design Chief for design strategy, systems, branding, photography, and more.

**How to apply:** When working on design challenges in this project, start with `/Design` and describe what you need. Design Chief will route you to the right specialist.
