---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_DELETE_EVENT"
toolkit: "googlecalendar"
nombre: "Delete event"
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
  - "Delete event"
---

# Delete event

Tool `GOOGLECALENDAR_DELETE_EVENT` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"response_data":{"status":"success"}}

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_DELETE_EVENT
label: "Delete event"
description: "Deletes an event from the specified calendar."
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
    default: "primary"
  - key: send_updates
    label: "SendUpdates"
    type: select
    options:
      - all
      - externalOnly
      - none
  - key: send_notifications
    label: "Send Notifications"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_DELETE_EVENT
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  event_id: "<event_id>"
```
