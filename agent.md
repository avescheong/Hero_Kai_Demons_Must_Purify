# Agent Router: Demons Must Purify

## 1. Project Identity
- Project: Demons Must Purify (Zero-Violence Roguelike Kindness Tower Defense)
- Workspace Location: 010. Demons must purify
- Target Stack: Self-contained HTML5 + Canvas 2D + Tailwind CSS + Web Audio API
- Created: 2026-12-19

## 2. Boot Protocol (Run First Every Session)
- Read agent.md, MEMORY.md, and handover.md before taking action.
- Check Last Gate Verdict in MEMORY.md; never advance past a fail: gate.
- Resume from the Exact Resume Pointer in MEMORY.md. Do not redo [x] checkpoints.
- Update MEMORY.md in place after every completed step, test pass, or resolved error.

## 3. Build Guardrails & Continuity Invariants
- Zero-Violence Creative Lock: Never include blood, gore, death animations, corpses, or killing terminology. Every demon fills a golden Purification Meter and transforms into a smiling Kindness Spirit floating upward with warm speech bubbles.
- Core Loop Lock: Preserve Monster Must Die-inspired roguelike TD loop (1 Lotus Summoning Sanctuary, up to 4 auto-casting Guardians, 3-card Roguelike Blessing drafts, Duo Synergies, unlimited play, permanent Starlight Talents).
- Zone 1 Read-Only Core Lock: Never silently rewrite agent.md during active execution; propose a concise 1-line diff for human approval, and delete 1 obsolete line for every new line added.
- Single-Handover Rule: Maintain strictly ONE handover.md. Always update it in place.
- Live Memory Cap: Keep MEMORY.md overwritten in place and under 150 lines. Always log failed attempts under Dead Ends / Do-Not-Repeat.
- 3 Next Steps Rule: End every completed task (both in handover.md and in chat) with exactly 3 concrete, actionable next steps.
