---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_LIST_SETTINGS"
toolkit: "googlecalendar"
nombre: "List calendar settings (deprecated)"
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
  - "List calendar settings (deprecated)"
---

# List calendar settings (deprecated)

Tool `GOOGLECALENDAR_LIST_SETTINGS` · lectura · Ajustes.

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
tool: GOOGLECALENDAR_LIST_SETTINGS
label: "List calendar settings (deprecated)"
description: "DEPRECATED: Use GOOGLECALENDAR_SETTINGS_LIST instead."
submit: Ejecutar
result: notice
fields:
  - key: pageToken
    label: "Page Token"
    type: text
  - key: maxResults
    label: "Max Results"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_LIST_SETTINGS
label: "Ejecutar"
args:
  maxResults: 10
```
