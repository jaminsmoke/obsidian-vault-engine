---
tags:
  - composio
  - panel
  - github
---

# Repositorios sin actividad

Abre el [[Workspaces/GitHub/Repositorios sin actividad/Flujo.workflow|archivo del workflow]] para editar los nodos y sus conexiones. Ejecuta el flujo para actualizar la Base.

## Vista de resultados

```composio-workflow
type: view
workflow: github.repositorios-sin-actividad
base: "Resultados.base#Repositorios"
label: Actualizar desde GitHub
```

La Base muestra la última publicación completada en esta bóveda. Este panel usa el umbral predeterminado del workflow (30 días), así que es la ejecución que actualiza la Base.

## Otro umbral

El mismo workflow con 90 días. Al no usar los valores predeterminados, esta ejecución no publica la Base: el resultado se muestra aquí y no pisa el anterior.

```composio-workflow
type: view
workflow: github.repositorios-sin-actividad
with: { dias: 90 }
output: repositorios
label: Repositorios sin push en 90 días
```

Si quieres que un panel con parámetros actualice la Base, añade `publish: true` al bloque.

## Criterio del workflow

- Consultar las páginas de repositorios accesibles con la cuenta de GitHub elegida.
- Usar `pushed_at` para calcular los días sin push. El umbral es el parámetro `dias` (30 por defecto) y cada panel puede pedir otro con `with`. Los repositorios recientes o sin fecha aparecen en la segunda rama.
- Mostrar el estado de archivado junto a cada repositorio.

[[Workflows en Canvas|Cómo componer nodos y ramas]]
