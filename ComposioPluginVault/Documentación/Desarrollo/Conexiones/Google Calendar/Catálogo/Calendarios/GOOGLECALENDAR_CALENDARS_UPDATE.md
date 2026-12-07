---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CALENDARS_UPDATE"
toolkit: "googlecalendar"
nombre: "Update calendar"
familia: "Calendarios"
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
  - "Update calendar"
---

# Update calendar

Tool `GOOGLECALENDAR_CALENDARS_UPDATE` · escritura · Calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CALENDARS_UPDATE
label: "Update calendar"
description: "Full PUT-style update that overwrites all calendar metadata fields; unspecified optional fields are cleared."
submit: Ejecutar
result: notice
fields:
  - key: summary
    label: "Summary"
    type: textarea
    required: true
  - key: calendarId
    label: "Calendar Id"
    type: text
    required: true
  - key: location
    label: "Location"
    type: text
  - key: timeZone
    label: "Time Zone"
    type: text
  - key: description
    label: "Description"
    type: textarea
```
