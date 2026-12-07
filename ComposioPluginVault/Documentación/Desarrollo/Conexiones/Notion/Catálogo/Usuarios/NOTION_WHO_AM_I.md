---
tags:
  - composio
  - notion-tool
slug: "NOTION_WHO_AM_I"
toolkit: "notion"
nombre: "Who Am I"
familia: "Usuarios"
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
  - "Who Am I"
---

# Who Am I

Tool `NOTION_WHO_AM_I` · lectura · Usuarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "data":{"id":"42d41ebe-623c-8120-a8a6-00277e4af604","name":"Composio","owner_email":"jaminsmoke@gmail.com","type":"bot","workspace_name":"Proyectos de

## Formulario

```composio
type: form
tool: NOTION_WHO_AM_I
label: "Who Am I"
description: "Return the identity (workspace, owner) of the connected Notion account."
submit: Ejecutar
result: notice
```
