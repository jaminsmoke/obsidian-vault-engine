---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_REMOVE_ATTENDEE"
toolkit: "googlecalendar"
nombre: "Remove attendee from event"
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
  - "Remove attendee from event"
---

# Remove attendee from event

Tool `GOOGLECALENDAR_REMOVE_ATTENDEE` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":"https://www.google.com/calendar/event?eid=NnY2MG83ZmJvNXM5b3RkMjcwM2NxNnRiMW8gMGEyZGYzMjdiZDBkMmU3M2ViOGQ2YzVkMGIwNDliZmE3NjU4YWYzODky

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_REMOVE_ATTENDEE
label: "Remove attendee from event"
description: "Removes an attendee from a specified event in a Google Calendar; the calendar and event must exist."
submit: Ejecutar
result: notice
fields:
  - key: event_id
    label: "Event Id"
    type: text
    required: true
  - key: attendee_email
    label: "Attendee Email"
    type: text
    required: true
  - key: calendar_id
    label: "Calendar Id"
    type: text
    default: "primary"
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_REMOVE_ATTENDEE
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  event_id: "<event_id>"
  attendee_email: "usuario-02@example.com"
```
