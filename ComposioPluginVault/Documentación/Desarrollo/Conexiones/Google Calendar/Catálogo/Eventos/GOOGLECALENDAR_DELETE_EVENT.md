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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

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
