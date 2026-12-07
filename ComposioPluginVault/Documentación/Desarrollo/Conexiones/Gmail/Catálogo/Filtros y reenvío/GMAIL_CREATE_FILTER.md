---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_CREATE_FILTER"
toolkit: "gmail"
nombre: "Create Gmail filter"
familia: "Filtros y reenvío"
tipo: "escritura"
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
  - "Create Gmail filter"
---

# Create Gmail filter

Tool `GMAIL_CREATE_FILTER` · escritura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: 403 por falta de `gmail.settings.basic`; no se ha creado ningún filtro.

> [!warning] Bloqueo de permisos
> 403 por falta de `gmail.settings.basic`; no se ha creado ningún filtro.

## Formulario

```composio
type: form
tool: GMAIL_CREATE_FILTER
label: "Create Gmail filter"
description: "Tool to create a new Gmail filter with specified criteria and actions."
submit: Ejecutar
result: notice
fields:
  - key: criteria
    label: "Criterios"
    required: true
  - key: action
    label: "Acción"
    required: true
```
