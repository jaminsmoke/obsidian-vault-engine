---
tags:
  - composio
  - github-tool
slug: "GITHUB_COMPARE_TWO_COMMITS"
nombre: "Compare two commits"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - chart
  - timeline
estado: "completado"
---

# Compare two commits

Tool `GITHUB_COMPARE_TWO_COMMITS` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `fields`, `value`, `table`, `form`
- **Recomendado**: `fields` para el resumen de la comparación
- **Limitaciones**: `basehead` usa `BASE...HEAD`; admite ramas, tags y SHAs. La respuesta incluye commits y archivos.

## Comparación de releases

```composio
type: fields
tool: GITHUB_COMPARE_TWO_COMMITS
label: 0.4.1 → 0.4.3
refresh: manual
props:
  - path: status
    label: Estado
  - path: ahead_by
    label: Por delante
    format: number
  - path: behind_by
    label: Por detrás
    format: number
  - path: total_commits
    label: Commits
    format: number
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  basehead: 0.4.1...0.4.3
```
