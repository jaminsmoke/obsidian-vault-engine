---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CALENDAR_LIST_DELETE"
toolkit: "googlecalendar"
nombre: "Remove calendar from list"
familia: "Lista de calendarios"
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
  - "Remove calendar from list"
---

# Remove calendar from list

Tool `GOOGLECALENDAR_CALENDAR_LIST_DELETE` · escritura · Lista de calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CALENDAR_LIST_DELETE
label: "Remove calendar from list"
description: "Removes a calendar from the user's calendar list, unsubscribing from it without deleting the calendar itself."
submit: Ejecutar
result: notice
fields:
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
```
