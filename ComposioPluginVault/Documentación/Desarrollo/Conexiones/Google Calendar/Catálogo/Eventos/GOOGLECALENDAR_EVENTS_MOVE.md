---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_EVENTS_MOVE"
toolkit: "googlecalendar"
nombre: "Move event"
familia: "Eventos"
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
  - "Move event"
---

# Move event

Tool `GOOGLECALENDAR_EVENTS_MOVE` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_EVENTS_MOVE
label: "Move event"
description: "Moves a default event to another calendar, changing its organizer."
submit: Ejecutar
result: notice
fields:
  - key: event_id
    label: "Event Id"
    type: text
    required: true
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
  - key: destination
    label: "Destination"
    type: text
    required: true
  - key: send_updates
    label: "SendUpdates"
    type: select
    options:
      - all
      - externalOnly
      - none
```
