---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_EVENTS_IMPORT"
toolkit: "googlecalendar"
nombre: "Import event"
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
  - "Import event"
---

# Import event

Tool `GOOGLECALENDAR_EVENTS_IMPORT` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"response_data":{"created":"2026-12-07T18:45:25.000Z","creator":{"email":"usuario-02@example.com"},"display_url":"https://www.google.com/calendar/event

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_EVENTS_IMPORT
label: "Import event"
description: "Tool to import an event as a private copy to a calendar."
submit: Ejecutar
result: notice
fields:
  - key: iCalUID
    label: "I Cal Uid"
    type: text
    required: true
  - key: status
    label: "Status"
    type: text
  - key: colorId
    label: "Color Id"
    type: text
  - key: summary
    label: "Summary"
    type: textarea
  - key: location
    label: "Location"
    type: text
  - key: sequence
    label: "Sequence"
    type: number
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_EVENTS_IMPORT
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  iCalUID: "prueba-composio-1796669125145@example.com"
  start: {"dateTime":"2026-12-09T17:00:00Z","timeZone":"UTC"}
  end: {"dateTime":"2026-12-09T18:00:00Z","timeZone":"UTC"}
  summary: "Evento importado"
```
