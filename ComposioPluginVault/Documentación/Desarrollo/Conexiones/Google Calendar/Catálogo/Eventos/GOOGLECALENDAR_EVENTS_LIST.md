---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_EVENTS_LIST"
toolkit: "googlecalendar"
nombre: "List events"
familia: "Eventos"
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
  - "List events"
---

# List events

Tool `GOOGLECALENDAR_EVENTS_LIST` · lectura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"accessRole":"owner","defaultReminders":[],"description":"Calendario de verificación","etag":"\"p33vp3pk4vb0pg0o\"","items":[{"attendees":[{"email":"

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_EVENTS_LIST
label: "List events"
description: "Lists or incrementally synchronizes events from one calendar, defaulting to the connected user's primary calendar."
submit: Ejecutar
result: notice
fields:
  - key: query
    label: "Query"
    type: text
  - key: fields
    label: "Fields"
    type: text
  - key: iCalUID
    label: "I Cal Uid"
    type: text
  - key: orderBy
    label: "Order By"
    type: select
    options:
      - startTime
      - updated
  - key: timeMax
    label: "Time Max"
    type: text
  - key: timeMin
    label: "Time Min"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_EVENTS_LIST
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  timeMin: "2026-12-09T00:00:00Z"
  timeMax: "2026-12-12T00:00:00Z"
  singleEvents: true
```
