---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CALENDAR_LIST_PATCH"
toolkit: "googlecalendar"
nombre: "Patch calendar list entry"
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
estado: "completado"
verificado: true
aliases:
  - "Patch calendar list entry"
---

# Patch calendar list entry

Tool `GOOGLECALENDAR_CALENDAR_LIST_PATCH` · escritura · Lista de calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"accessRole":"owner","backgroundColor":"#9a9cff","colorId":"17","conferenceProperties":{"allowedConferenceSolutionTypes":["hangoutsMeet"]},"dataOwner

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CALENDAR_LIST_PATCH
label: "Patch calendar list entry"
description: "Updates an existing calendar on the user's calendar list using patch semantics."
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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_CALENDAR_LIST_PATCH
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  summaryOverride: "Prueba en la lista"
```
