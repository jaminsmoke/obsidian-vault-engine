---
tags:
  - composio
  - panel
  - github
---

# Repositorios sin actividad

Abre el [[Workflows/GitHub/Repositorios sin actividad/Flujo.canvas|Canvas del workflow]] para editar los nodos y sus conexiones. Ejecuta el flujo para actualizar la Base.

## Vista de resultados

```composio-workflow
type: view
workflow: github.repositorios-sin-actividad
base: "Resultados.base#Repositorios"
label: Actualizar desde GitHub
```

La Base muestra la última publicación completada en esta bóveda.

## Criterio del workflow

- Consultar las páginas de repositorios accesibles con la cuenta de GitHub elegida.
- Usar `pushed_at` para calcular los días sin push. El umbral inicial es de 30 días y se cambia en la tarjeta de condición. Los repositorios recientes o sin fecha aparecen en la segunda rama.
- Mostrar el estado de archivado junto a cada repositorio.

[[Workflows en Canvas|Cómo componer nodos y ramas]]
