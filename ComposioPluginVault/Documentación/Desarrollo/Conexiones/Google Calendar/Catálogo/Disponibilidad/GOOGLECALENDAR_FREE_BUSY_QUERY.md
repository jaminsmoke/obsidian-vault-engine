---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_FREE_BUSY_QUERY"
toolkit: "googlecalendar"
nombre: "Query calendar availability"
familia: "Disponibilidad"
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
  - "Query calendar availability"
---

# Query calendar availability

Tool `GOOGLECALENDAR_FREE_BUSY_QUERY` · lectura · Disponibilidad.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"calendars":{"b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1@group.calendar.google.com":{"busy":[{"end":"2026-12-09T11:00:00Z","sta

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_FREE_BUSY_QUERY
label: "Query calendar availability"
description: "Queries raw busy intervals for one or more calendars or groups over an exact time range."
submit: Ejecutar
result: notice
fields:
  - key: timeMax
    label: "Time Max"
    type: text
    required: true
  - key: timeMin
    label: "Time Min"
    type: text
    required: true
  - key: timeZone
    label: "Time Zone"
    type: text
  - key: groupExpansionMax
    label: "Group Expansion Max"
    type: number
  - key: calendarExpansionMax
    label: "Calendar Expansion Max"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_FREE_BUSY_QUERY
label: "Ejecutar"
args:
  timeMin: "2026-12-09T00:00:00Z"
  timeMax: "2026-12-09T23:59:59Z"
  items: [{"id":"b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1@group.calendar.google.com"}]
```
