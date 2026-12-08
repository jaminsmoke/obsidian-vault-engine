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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":"https://calendar.google.com/calendar/u/0/r/settings","etag":"\"p32ftfgcbvb0pg0o\"","items":[{"display_url":null,"etag":"\"158981400000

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_SETTINGS_LIST
label: "Ejecutar"
args:

```
