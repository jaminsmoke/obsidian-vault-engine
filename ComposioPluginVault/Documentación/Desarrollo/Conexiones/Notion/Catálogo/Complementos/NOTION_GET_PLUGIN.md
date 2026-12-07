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
estado: "completado"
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
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "id":"b7c4a31e-f5dc-41c6-98f6-8342750db947","url":"https://s3.us-west-2.amazonaws.com/temporary.notion-static.com/public-api/plugin-directories/b7c4a3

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
