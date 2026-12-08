---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_EVENTS_GET"
toolkit: "googlecalendar"
nombre: "Get event"
familia: "Eventos"
tipo: "lectura"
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
  - "Get event"
---

# Get event

Tool `GOOGLECALENDAR_EVENTS_GET` · lectura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"attendees":[{"email":"usuario-02@example.com","responseStatus":"needsAction"}],"conferenceData":{"conferenceId":"xye-mbka-wds","conferenceSolution":{"

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_EVENTS_GET
label: "Get event"
description: "Retrieves a SINGLE event by its unique event_id (REQUIRED)."
submit: Ejecutar
result: notice
fields:
  - key: event_id
    label: "Event Id"
    type: text
    required: true
  - key: time_zone
    label: "Time Zone"
    type: text
  - key: calendar_id
    label: "Calendar Id"
    type: text
    default: "primary"
  - key: max_attendees
    label: "Max Attendees"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_EVENTS_GET
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  event_id: "<event_id>"
```
