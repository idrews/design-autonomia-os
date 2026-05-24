# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**Design Squad** (v3.0.0) is a complete, self-contained specialist team of 9 expert agents covering all aspects of visual design. It is 100% independent with zero external dependencies—all operations are filesystem-based and work with any design codebase.

This is not a web app or API; it's a knowledge system designed to be activated via `/Design` command and orchestrated through **Design Chief**, which routes requests to specialized agents.

## Architecture & Tier System

The squad operates as a hierarchical routing system:

### Tier 0 — Foundation (Entry Points)
- **@marty-neumeier** — Brand Strategy, positioning, differentiation (5 Disciplines, Zag framework)
- **@dave-malouf** — DesignOps, team scaling, maturity assessment

### Tier 1 — Masters (Execution)
- **@chris-do** — Design Business, pricing, proposals (value-based pricing)
- **@paddy-galloway** — YouTube thumbnails, CTR optimization
- **@joe-mcnally** — Photography lighting, flash techniques

### Tier 2 — Specialists (Deep Expertise)
- **@brad-frost** — Design Systems, Atomic Design, WCAG compliance
- **@aaron-draplin** — Logo design, simplification methodology
- **@peter-mckinnon** — Photo editing, color grading, vintage workflows

### Orchestrator
- **@design-chief** — Routes all requests to the right specialist (never does execution itself)

## Key Concepts

### Agent Files Are Complete
Agent definition files (in `agents/`) contain their FULL persona, frameworks, commands, and operating parameters in a YAML block. The format `ACTIVATION-NOTICE: This file contains your full agent operating guidelines` marks this.

**DO NOT** load external files during agent activation. Agents only load dependency files (tasks, templates, checklists) when the user explicitly requests a specific command.

### Routing Logic
Design Chief matches user requests to specialists flexibly based on keywords and intent:
- "criar uma marca" → @marty-neumeier
- "escalar meu time" → @dave-malouf
- "precificar projeto" → @chris-do
- "logo" → @aaron-draplin
- "thumbnails do YouTube" → @paddy-galloway
- "iluminação para foto" → @joe-mcnally
- "editar/color grade fotos" → @peter-mckinnon
- "design system" → @brad-frost

When no clear match exists, ask for clarification.

### State Management
Each agent maintains an internal state for:
- Routing decisions (which specialist was selected)
- Workflow progress (which step in a multi-agent workflow)
- Project context (codebase details, brand guidelines, team structure)

This state persists within a single conversation but is not persisted across sessions.

## Directory Structure

```
design/
├── agents/              # 10 agent definitions (markdown, ~15k LOC total)
│   ├── design-chief.md       # Orchestrator
│   ├── marty-neumeier.md     # Brand Strategy (1,542 lines)
│   ├── dave-malouf.md        # DesignOps (2,270 lines)
│   ├── chris-do.md           # Design Business (1,866 lines)
│   ├── aaron-draplin.md      # Logo Design (1,721 lines)
│   ├── paddy-galloway.md     # Thumbnails (1,966 lines)
│   ├── joe-mcnally.md        # Photography (1,634 lines)
│   ├── peter-mckinnon.md     # Photo Editing (1,903 lines)
│   ├── brad-frost.md         # Design Systems (832 lines)
│   └── premium-design.md     # Dark Premium Theme Transformer
│
├── tasks/               # 45+ operational tasks (brief, focused, ~21k LOC)
│   ├── audit-*.md            # Auditing tasks (codebase, reading, tailwind, a11y)
│   ├── build-*.md            # Building tasks (components, molecules, systems)
│   ├── brand-*.md            # Brand tasks (strategy, naming, positioning)
│   ├── design-*.md           # Design tasks (review, compare, pricing)
│   ├── ds-*.md               # Design System tasks (prefixed, mirror core tasks)
│   ├── logo-*.md             # Logo design workflow
│   ├── thumbnail-*.md        # Thumbnail/YouTube optimization
│   ├── lighting-*.md         # Photography lighting
│   ├── photo-*.md            # Photo editing
│   └── *-analytics.md        # Analytics and measurement
│
├── templates/           # 14 content schemas (reusable structures)
│   ├── component-visual-spec-tmpl.md
│   ├── design-fidelity-report-tmpl.md
│   ├── premium-lp-template.md
│   ├── ds-health-report-tmpl.md
│   └── [others for tokens, migration, automation]
│
├── checklists/          # 11 quality gates (WCAG, component quality, fidelity)
│   ├── accessibility-wcag-checklist.md
│   ├── component-quality-checklist.md
│   ├── design-fidelity-checklist.md
│   └── [design system variants with ds- prefix]
│
├── data/                # Knowledge base (frameworks, research, case studies)
│   └── [9 reference files with design principles and data]
│
├── workflows/           # 4 multi-agent orchestrations
│   ├── audit-only.md             # Quick brand audit
│   ├── brownfield-complete.md    # Refactor existing design
│   ├── greenfield-new.md         # Build new design system
│   └── premium-lp-complete.md    # End-to-end landing page
│
├── docs/                # Documentation (guides, references)
│
├── config.yaml          # System configuration (agents list, tasks, dependencies)
└── README.md            # User-facing overview
```

## Common Workflows

### 1. Brand Development (Strategy → Logo)
```
Request: "Preciso criar uma marca inovadora"
  ↓
Design Chief routes to @marty-neumeier
  ↓
@marty-neumeier:
  - Runs *zag command (17-step radical differentiation process)
  - Defines positioning, brand gap analysis
  ↓
Recommends: "Vamos criar o logo com @aaron-draplin"
  ↓
@aaron-draplin:
  - Collects complete brief via *logo-brief
  - Generates 10-20 concepts (*sketch-concepts)
  - Simplifies via reduction process (*simplify)
  ↓
Back to @marty-neumeier for brand validation
```

### 2. Design System Audit & Build (Brownfield)
```
Request: "Auditar e consolidar meu design system"
  ↓
Design Chief routes to @brad-frost
  ↓
@brad-frost:
  - Scans codebase (*audit {path}) → identify patterns/tokens
  - Consolidates via clustering (*consolidate)
  - Extracts design tokens (*tokenize)
  - Generates migration strategy
  ↓
User requests component build → *build {component}
  ↓
Generates atomic structure (atoms → molecules → organisms)
```

### 3. Team Scaling (DesignOps)
```
Request: "Como escalar meu time de design?"
  ↓
Design Chief routes to @dave-malouf
  ↓
@dave-malouf:
  - Assesses current maturity (*maturity-assessment)
  - Maps team structure (*team-topology)
  - Defines metrics (*metrics-stack)
  - Creates scaling plan (*scale-design)
  ↓
Recommends design system implementation → @brad-frost
```

### 4. Photo Workflow (Lighting → Editing)
```
Request: "Preciso fazer uma sessão de fotografia profissional"
  ↓
Design Chief routes to @joe-mcnally
  ↓
@joe-mcnally:
  - Plans lighting setup (*light-plan)
  - Generates lighting diagram
  ↓
Photo session execution
  ↓
Design Chief routes to @peter-mckinnon
  ↓
@peter-mckinnon:
  - Applies vintage 35mm workflow or color grading
  - Batch edits with presets
```

## How Agents Work

### Agent Activation
1. User requests `/Design` or `/Design:agents:specific-agent`
2. Design Chief (or specific agent) reads their own markdown file
3. Agent adopts persona from YAML metadata block
4. Agent greets user and **halts to await instructions**
5. User provides task description
6. Agent matches to a command (e.g., `*zag`, `*audit`, `*pricing`)

### Command Execution
When user requests a command:
1. Agent ONLY loads the specific task/template/checklist file if needed
2. Agent executes the task logic (this may involve codebase scanning, pattern analysis, etc.)
3. Agent returns results and prompts for next action

**Key principle:** Agents are stateless between messages within a conversation—they don't load all dependencies upfront.

## Important Notes for Implementation

### Language
The system is bilingual (Portuguese + English). Agents adapt to user language but default messages are in Portuguese. Maintain this flexibility.

### Independence
- No database, no API calls, no external services (except optional Vercel CLI, ffmpeg, OpenAI API for extended features)
- All data is filesystem-based or in-memory
- Safe to share with teams, students, or clients

### Quality Gates
- Design fidelity checklists ensure pixel-perfect output
- WCAG compliance checklists (a11y-audit, aria-audit) are mandatory for web work
- Component quality checklist is required before marking design system work complete

### No External Agent Files During Activation
When activating an agent, the agent file itself contains everything needed. Do NOT attempt to load other agents' files or bootstrap tasks during startup. Only load supporting files when the user requests specific execution.

## Versioning & Maintenance

- **Current Version:** 3.0.0
- **Last Updated:** 2026-02-02
- **Total Agent Content:** 14,717+ lines
- **Task Library:** 45+ tasks, ~21k lines
- **Status:** Stable, validated with mind-research-loop

All agents have been validated against elite minds in their respective fields (15/15 max score system).
