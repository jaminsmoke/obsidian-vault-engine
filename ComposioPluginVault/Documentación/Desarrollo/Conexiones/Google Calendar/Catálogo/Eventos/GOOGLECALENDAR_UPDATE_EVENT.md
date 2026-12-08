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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"response_data":{"conferenceData":{"conferenceId":"xye-mbka-wds","conferenceSolution":{"iconUri":"https://fonts.gstatic.com/s/i/productlogos/meet_202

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_UPDATE_EVENT
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  event_id: "<event_id>"
  start_datetime: "2026-12-09T12:00:00Z"
  end_datetime: "2026-12-09T13:00:00Z"
  summary: "Evento actualizado"
```
