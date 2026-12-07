---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CALENDAR_LIST_GET"
toolkit: "googlecalendar"
nombre: "Get single calendar by id"
familia: "Lista de calendarios"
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
estado: "parcial"
aliases:
  - "Get single calendar by id"
---

# Get single calendar by id

Tool `GOOGLECALENDAR_CALENDAR_LIST_GET` · lectura · Lista de calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CALENDAR_LIST_GET
label: "Get single calendar by id"
description: "Retrieves metadata for a SINGLE specific calendar from the user's calendar list by its calendar ID."
submit: Ejecutar
result: notice
fields:
  - key: calendarId
    label: "Calendar Id"
    type: text
    required: true
```
