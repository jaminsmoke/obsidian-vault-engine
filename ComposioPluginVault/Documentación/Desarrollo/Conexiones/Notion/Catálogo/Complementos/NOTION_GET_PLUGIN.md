---
tags:
  - composio
  - notion-tool
slug: "NOTION_GET_PLUGIN"
toolkit: "notion"
nombre: "Get plugin"
familia: "Complementos"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Get plugin"
---

# Get plugin

Tool `NOTION_GET_PLUGIN` · lectura · Complementos.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el workspace: la ficha está creada desde el esquema, falta ejecutarla.

## Formulario

```composio
type: form
tool: NOTION_GET_PLUGIN
label: "Get plugin"
description: "Get a temporary download URL for one Notion Agent Skills plugin."
submit: Ejecutar
result: notice
fields:
  - key: plugin_id
    label: "Plugin Id"
    required: true
    placeholder: "9b4a1d3f-1f0a-4c2a-9f0b-6c1f5a3d2e10"
```
