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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"response_data":{"conferenceData":{"conferenceId":"xye-mbka-wds","conferenceSolution":{"iconUri":"https://fonts.gstatic.com/s/i/productlogos/meet_202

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_EVENTS_MOVE
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  event_id: "<event_id>"
  destination: "<calendar_id>"
```
