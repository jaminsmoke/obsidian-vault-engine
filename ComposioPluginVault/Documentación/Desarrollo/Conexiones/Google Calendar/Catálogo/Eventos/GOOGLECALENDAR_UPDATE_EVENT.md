---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_UPDATE_EVENT"
toolkit: "googlecalendar"
nombre: "Update google event"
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
  - "Update google event"
---

# Update google event

Tool `GOOGLECALENDAR_UPDATE_EVENT` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_UPDATE_EVENT
label: "Update google event"
description: "Replaces an existing Google Calendar event using its event ID and required start time."
submit: Ejecutar
result: notice
fields:
  - key: event_id
    label: "Event Id"
    type: text
    required: true
  - key: start_datetime
    label: "Start Datetime"
    type: text
    required: true
  - key: summary
    label: "Summary"
    type: textarea
  - key: location
    label: "Location"
    type: text
  - key: timezone
    label: "Timezone"
    type: text
  - key: eventType
    label: "Event Type"
    type: select
    options:
      - birthday
      - default
      - focusTime
      - outOfOffice
      - workingLocation
    default: "default"
```
