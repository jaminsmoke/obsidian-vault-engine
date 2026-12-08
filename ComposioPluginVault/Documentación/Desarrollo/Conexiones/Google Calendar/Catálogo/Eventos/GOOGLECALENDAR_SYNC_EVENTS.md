---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_SYNC_EVENTS"
toolkit: "googlecalendar"
nombre: "Sync events (deprecated)"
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
  - "Sync events (deprecated)"
---

# Sync events (deprecated)

Tool `GOOGLECALENDAR_SYNC_EVENTS` · lectura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"accessRole":"owner","defaultReminders":[],"description":"Calendario de verificación","display_url":null,"etag":"\"p32vrlek6vb0pg0o\"","event_data":{

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_SYNC_EVENTS
label: "Sync events (deprecated)"
description: "Deprecated: Retrieves a page of Google Calendar events for full or incremental synchronization, using a sync token for changes."
submit: Ejecutar
result: notice
fields:
  - key: page_token
    label: "Page Token"
    type: text
  - key: sync_token
    label: "Sync Token"
    type: text
  - key: calendar_id
    label: "Calendar Id"
    type: text
    default: "primary"
  - key: max_results
    label: "Max Results"
    type: number
  - key: single_events
    label: "Single Events"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_SYNC_EVENTS
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  max_results: 10
```
