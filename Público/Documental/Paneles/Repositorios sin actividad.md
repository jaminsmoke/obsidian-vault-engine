---
tags:
  - composio
  - panel
  - archivado
---

# Repositorios sin actividad (panel legado)

El demo actual del vault es [[Público/Lógica/Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]] (listado simple + salida `repositorios`). El flujo «sin actividad» con umbral sigue en fixtures del código (`src/modules/workspaces/workflows/fixtures/workflows/`).

Este panel queda como referencia del bloque `type: view`:

```composio-workflow
type: view
workflow: github.repositories-list
output: repositorios
label: List repositories
```

[[Workflows en Canvas|Cómo componer nodos y ramas]]
