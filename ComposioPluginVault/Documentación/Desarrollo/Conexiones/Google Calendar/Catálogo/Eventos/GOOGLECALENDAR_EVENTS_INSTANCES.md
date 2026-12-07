---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_EVENTS_INSTANCES"
toolkit: "googlecalendar"
nombre: "Get event instances"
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
  - "Get event instances"
---

# Get event instances

Tool `GOOGLECALENDAR_EVENTS_INSTANCES` · lectura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_EVENTS_INSTANCES
label: "Get event instances"
description: "Returns instances of the specified recurring event."
submit: Ejecutar
result: notice
fields:
  - key: eventId
    label: "Event Id"
    type: text
    required: true
  - key: calendarId
    label: "Calendar Id"
    type: text
    required: true
  - key: timeMax
    label: "Time Max"
    type: text
  - key: timeMin
    label: "Time Min"
    type: text
  - key: timeZone
    label: "Time Zone"
    type: text
  - key: pageToken
    label: "Page Token"
    type: text
```
