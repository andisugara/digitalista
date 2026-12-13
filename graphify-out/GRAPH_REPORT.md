# Graph Report - digitalista  (2026-12-13)

## Corpus Check
- 6 files · ~5,410,861 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 38 nodes · 32 edges · 7 communities (5 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `da1e6366`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Company Profile PT Digitalista Kreasi Indonesia
- package.json
- devDependencies
- rules/graphify.md
- workflows/graphify.md

## God Nodes (most connected - your core abstractions)
1. `Company Profile PT Digitalista Kreasi Indonesia` - 6 edges
2. `scripts` - 3 edges
3. `🐳 Cara Menjalankan dengan Docker` - 3 edges
4. `tailwindcss` - 2 edges
5. `build:css` - 1 edges
6. `watch:css` - 1 edges
7. `tailwindcss` - 1 edges
8. `graphify` - 1 edges
9. `Workflow: graphify` - 1 edges
10. `🎨 Identitas & Skema Warna (Brand Identity)` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (7 total, 2 thin omitted)

### Community 1 - "Company Profile PT Digitalista Kreasi Indonesia"
Cohesion: 0.22
Nodes (8): 1. Menggunakan Docker Compose (Direkomendasikan), 2. Menggunakan Docker Build Langsung, 🐳 Cara Menjalankan dengan Docker, Company Profile PT Digitalista Kreasi Indonesia, 🚀 Fitur Utama Website, 🎨 Identitas & Skema Warna (Brand Identity), 💻 Menjalankan Tanpa Docker (Langsung di Browser), 📁 Struktur Direktori & Multi-Page

### Community 2 - "package.json"
Cohesion: 0.29
Nodes (6): description, name, scripts, build:css, watch:css, version

### Community 3 - "devDependencies"
Cohesion: 0.67
Nodes (3): devDependencies, tailwindcss, tailwindcss

## Knowledge Gaps
- **14 isolated node(s):** `name`, `version`, `description`, `build:css`, `watch:css` (+9 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `devDependencies` connect `devDependencies` to `package.json`?**
  _High betweenness centrality (0.021) - this node is a cross-community bridge._
- **What connects `name`, `version`, `description` to the rest of the system?**
  _14 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `main.js` be split into smaller, more focused modules?**
  _Cohesion score 0.14285714285714285 - nodes in this community are weakly interconnected._