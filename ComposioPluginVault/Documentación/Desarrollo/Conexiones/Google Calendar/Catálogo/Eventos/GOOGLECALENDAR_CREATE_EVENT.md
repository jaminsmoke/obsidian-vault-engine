---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CREATE_EVENT"
toolkit: "googlecalendar"
nombre: "Create event"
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
  - "Create event"
---

# Create event

Tool `GOOGLECALENDAR_CREATE_EVENT` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CREATE_EVENT
label: "Create event"
description: "Creates a timed or all-day Google Calendar event and returns it under response_data, without conflict checking."
submit: Ejecutar
result: notice
fields:
  - key: summary
    label: "Summary"
    type: textarea
  - key: end_date
    label: "End Date"
    type: text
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
  - key: start_date
    label: "Start Date"
    type: text
```
