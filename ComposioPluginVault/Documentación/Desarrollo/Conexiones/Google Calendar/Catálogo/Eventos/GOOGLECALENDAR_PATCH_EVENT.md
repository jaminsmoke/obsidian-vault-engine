---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_PATCH_EVENT"
toolkit: "googlecalendar"
nombre: "Patch event"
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
  - "Patch event"
---

# Patch event

Tool `GOOGLECALENDAR_PATCH_EVENT` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"attendees":[{"email":"usuario-02@example.com","responseStatus":"needsAction"}],"conferenceData":{"conferenceId":"xye-mbka-wds","conferenceSolution":{"

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_PATCH_EVENT
label: "Patch event"
description: "Update specified fields of an existing event in a Google Calendar using patch semantics (array fields like `attendees` are fully replaced if provided); ensure the `calendar_id` and `event_id` are v..."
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
  - key: status
    label: "Status"
    type: select
    options:
      - confirmed
      - tentative
      - cancelled
  - key: summary
    label: "Summary"
    type: textarea
  - key: color_id
    label: "Color Id"
    type: text
  - key: end_time
    label: "End Time"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_PATCH_EVENT
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  event_id: "<event_id>"
  summary: "Evento parcheado"
```
