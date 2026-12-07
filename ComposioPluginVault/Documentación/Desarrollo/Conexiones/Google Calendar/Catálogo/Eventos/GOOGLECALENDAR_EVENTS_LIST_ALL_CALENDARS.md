---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_EVENTS_LIST_ALL_CALENDARS"
toolkit: "googlecalendar"
nombre: "List events from all calendars"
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
aliases:
  - "List events from all calendars"
---

# List events from all calendars

Tool `GOOGLECALENDAR_EVENTS_LIST_ALL_CALENDARS` · lectura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"calendars_queried":[{"id":"b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1@group.calendar.google.com","summary":null}],"composio_ex

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_EVENTS_LIST_ALL_CALENDARS
label: "List events from all calendars"
description: "Lists and deduplicates events across selected calendars or the user's calendar list for a time range."
submit: Ejecutar
result: notice
fields:
  - key: time_max
    label: "Time Max"
    type: text
    required: true
  - key: time_min
    label: "Time Min"
    type: text
    required: true
  - key: q
    label: "Q"
    type: text
  - key: show_deleted
    label: "Show Deleted"
    type: toggle
    default: false
  - key: single_events
    label: "Single Events"
    type: toggle
    default: true
  - key: response_detail
    label: "Response Detail"
    type: select
    options:
      - minimal
      - full
    default: "minimal"
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_EVENTS_LIST_ALL_CALENDARS
label: "Ejecutar"
args:
  time_min: "2026-12-09T00:00:00Z"
  time_max: "2026-12-12T00:00:00Z"
  calendar_ids: ["b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1@group.calendar.google.com"]
```
