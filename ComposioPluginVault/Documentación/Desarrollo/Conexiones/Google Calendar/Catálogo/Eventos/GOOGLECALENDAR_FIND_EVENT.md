---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_FIND_EVENT"
toolkit: "googlecalendar"
nombre: "Find event"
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
  - "Find event"
---

# Find event

Tool `GOOGLECALENDAR_FIND_EVENT` · lectura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"accessRole":"owner","defaultReminders":[],"description":"Calendario de verificación","display_url":null,"etag":"\"p32npbo45vb0pg0o\"","event_data":{

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_FIND_EVENT
label: "Find event"
description: "Finds events in a specified Google Calendar using text, time ranges, and event types."
submit: Ejecutar
result: notice
fields:
  - key: query
    label: "Query"
    type: text
  - key: order_by
    label: "Order By"
    type: text
  - key: time_max
    label: "Time Max"
    type: text
  - key: time_min
    label: "Time Min"
    type: text
  - key: page_token
    label: "Page Token"
    type: text
  - key: calendar_id
    label: "Calendar Id"
    type: text
    default: "primary"
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_FIND_EVENT
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  query: "Evento"
  time_min: "2026-12-09T00:00:00Z"
  time_max: "2026-12-12T00:00:00Z"
```
