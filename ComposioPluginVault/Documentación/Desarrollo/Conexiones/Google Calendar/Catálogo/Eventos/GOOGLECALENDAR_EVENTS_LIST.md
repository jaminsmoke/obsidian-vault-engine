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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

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
