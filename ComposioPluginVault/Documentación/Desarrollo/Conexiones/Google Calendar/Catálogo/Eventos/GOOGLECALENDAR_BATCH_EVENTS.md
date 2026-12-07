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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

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
