---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CALENDAR_LIST_UPDATE"
toolkit: "googlecalendar"
nombre: "Update calendar list entry"
familia: "Lista de calendarios"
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
  - "Update calendar list entry"
---

# Update calendar list entry

Tool `GOOGLECALENDAR_CALENDAR_LIST_UPDATE` · escritura · Lista de calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CALENDAR_LIST_UPDATE
label: "Update calendar list entry"
description: "Updates a calendar list entry's display/subscription settings (color, visibility, reminders, selection) for the authenticated user — does not modify the underlying calendar resource (title, timezon..."
submit: Ejecutar
result: notice
fields:
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
  - key: hidden
    label: "Hidden"
    type: toggle
  - key: colorId
    label: "Color Id"
    type: text
  - key: selected
    label: "Selected"
    type: toggle
  - key: colorRgbFormat
    label: "Color Rgb Format"
    type: toggle
  - key: backgroundColor
    label: "Background Color"
    type: text
```
