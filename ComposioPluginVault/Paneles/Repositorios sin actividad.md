---
tags:
  - composio
  - panel
  - archivado
---

# Repositorios sin actividad (panel legado)

El demo actual del vault es [[Workspaces/GitHub/Repositories List/Repositories List.workpage|Repositories List]] (listado simple + salida `repositorios`). El flujo «sin actividad» con umbral sigue en fixtures de test (`github.repositorios-sin-actividad`).

Este panel queda como referencia del bloque `type: view`:

```composio-workflow
type: view
workflow: github.repositories-list
output: repositorios
label: List repositories
```

[[Workflows en Canvas|Cómo componer nodos y ramas]]
