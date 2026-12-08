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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"accessRole":"owner","defaultReminders":[],"description":"","display_url":null,"etag":"\"p33vobj5hvb0pg0o\"","items":[{"attendees":[{"email":"jaminsm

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_EVENTS_INSTANCES
label: "Ejecutar"
args:
  calendarId: "<calendar_id>"
  eventId: "<event_id>"
  timeMin: "2026-12-09T00:00:00Z"
  timeMax: "2026-12-13T00:00:00Z"
```
