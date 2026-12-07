---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_BATCH_EVENTS"
toolkit: "googlecalendar"
nombre: "Batch events"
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
aliases:
  - "Batch events"
---

# Batch events

Tool `GOOGLECALENDAR_BATCH_EVENTS` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Cada operación lleva `op_id`, `method` (`POST`/`PATCH`/`DELETE`), `calendar_id` y el `body` del evento. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"by_status":{"200":1},"display_url":null,"failed":0,"results":[{"display_url":"https://www.google.com/calendar/event?eid=OTgzY3VpZ3VtYmFhYXJxZWNhZXVn

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_BATCH_EVENTS
label: "Batch events"
description: "Execute up to 1000 event mutations (create/patch/delete) in one Google Calendar HTTP batch request with per-item status/results."
submit: Ejecutar
result: notice
fields:
  - key: fail_fast
    label: "Fail Fast"
    type: toggle
    default: false
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_BATCH_EVENTS
label: "Ejecutar"
args:
  operations: [{"op_id":"op-prueba-1","method":"POST","calendar_id":"b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1@group.calendar.google.com","body":{"summary":"Evento por lote","start":{"dateTime":"2026-12-12T09:00:00Z","timeZone":"UTC"},"end":{"dateTime":"2026-12-12T10:00:00Z","timeZone":"UTC"}}}]
```
