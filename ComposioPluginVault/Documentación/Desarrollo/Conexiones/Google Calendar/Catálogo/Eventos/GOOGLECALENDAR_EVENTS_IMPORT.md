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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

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
