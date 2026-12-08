---
tags:
  - composio
  - panel
  - github
---

# Repositorios sin actividad

Abre el [[Paneles/Workflows/Repositorios sin actividad.canvas|Canvas del workflow]] para editar los nodos y sus conexiones. Desde este panel puedes ejecutar el mismo flujo y consultar el resultado.

## Vista de resultados

```composio-workflow
type: view
canvas: "Paneles/Workflows/Repositorios sin actividad.canvas"
start: inicio
output: antiguos
label: Repositorios sin actividad
```

## Criterio del workflow

- Consultar las páginas de repositorios accesibles con la cuenta de GitHub elegida.
- Usar `pushed_at` para calcular los días sin push. El umbral inicial es de 30 días y se cambia en la tarjeta de condición. Los repositorios recientes o sin fecha aparecen en la segunda rama.
- Mostrar el estado de archivado junto a cada repositorio.

[[Workflows en Canvas|Cómo componer nodos y ramas]]
