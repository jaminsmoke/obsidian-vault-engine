---
tags:
  - composio
  - github-tool
slug: "GITHUB_PUBLISH_SPONSORS_TIER_GRAPH_QL"
nombre: "Publicar un nivel de patrocinio"
familia: "Patrocinios"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Publicar un nivel de patrocinio"
---

# Publicar un nivel de patrocinio

Tool `GITHUB_PUBLISH_SPONSORS_TIER_GRAPH_QL` · escritura · Patrocinios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PUBLISH_SPONSORS_TIER_GRAPH_QL`
- **Familia**: Patrocinios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: la cuenta no tiene niveles. El nivel debe existir y estar en **borrador**; el id es el node ID del nivel.

Publica un nivel de patrocinio que estaba en borrador.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PUBLISH_SPONSORS_TIER_GRAPH_QL
label: Publicar un nivel de patrocinio
description: Publica un nivel de patrocinio que estaba en borrador.
submit: Publicar nivel
result: notice
fields:
  - key: tierId
    label: "Node ID del nivel"
    required: true
```

> [!warning] Escritura
> El nivel pasa a ser visible y acepta patrocinios reales de inmediato. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
