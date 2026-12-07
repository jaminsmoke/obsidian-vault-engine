---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_SETTINGS_LIST"
toolkit: "googlecalendar"
nombre: "List settings"
familia: "Ajustes"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "List settings"
---

# List settings

Tool `GOOGLECALENDAR_SETTINGS_LIST` · lectura · Ajustes.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_SETTINGS_LIST
label: "List settings"
description: "Lists the authenticated user's calendar settings, returning a page of settings identified by their id fields."
submit: Ejecutar
result: notice
fields:
  - key: pageToken
    label: "Page Token"
    type: text
  - key: syncToken
    label: "Sync Token"
    type: text
  - key: maxResults
    label: "Max Results"
    type: number
```
