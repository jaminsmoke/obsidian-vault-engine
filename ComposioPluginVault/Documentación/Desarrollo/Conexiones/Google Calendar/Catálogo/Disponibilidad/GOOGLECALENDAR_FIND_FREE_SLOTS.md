---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_FIND_FREE_SLOTS"
toolkit: "googlecalendar"
nombre: "Find free slots"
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
  - "Find free slots"
---

# Find free slots

Tool `GOOGLECALENDAR_FIND_FREE_SLOTS` · lectura · Disponibilidad.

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
tool: GOOGLECALENDAR_FIND_FREE_SLOTS
label: "Find free slots"
description: "Queries busy intervals and calculates free gaps for specified calendars, without filtering by meeting duration; the range is limited to 89 days, and calendar errors produce empty free slots marked ..."
submit: Ejecutar
result: notice
fields:
  - key: time_max
    label: "Time Max"
    type: text
  - key: time_min
    label: "Time Min"
    type: text
  - key: timezone
    label: "Timezone"
    type: text
    default: "UTC"
  - key: group_expansion_max
    label: "Group Expansion Max"
    type: number
    default: 100
  - key: calendar_expansion_max
    label: "Calendar Expansion Max"
    type: number
    default: 50
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_FIND_FREE_SLOTS
label: "Ejecutar"
args:
  time_min: "2026-12-09T00:00:00Z"
  time_max: "2026-12-09T23:59:59Z"
  items: [{"id":"b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1@group.calendar.google.com"}]
```
