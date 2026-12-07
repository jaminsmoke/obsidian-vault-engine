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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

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
