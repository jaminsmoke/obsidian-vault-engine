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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos con hora usan `start_datetime`/`end_datetime`; `start_date`/`end_date` solo valen para eventos de día completo. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"composio_execution_message":null,"display_url":"https://www.google.com/calendar/event?eid=NnY2MG83ZmJvNXM5b3RkMjcwM2NxNnRiMW8gMGEyZGYzMjdiZDBkMmU3M2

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_CREATE_EVENT
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  summary: "Con asistente"
  start_datetime: "2026-12-11T10:00:00Z"
  end_datetime: "2026-12-11T11:00:00Z"
  timezone: "UTC"
  attendees: ["usuario-02@example.com"]
```
