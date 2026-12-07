---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CLEAR_CALENDAR"
toolkit: "googlecalendar"
nombre: "Clear calendar"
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
  - "Clear calendar"
---

# Clear calendar

Tool `GOOGLECALENDAR_CLEAR_CALENDAR` · escritura · Calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: Failed to clear calendar. Google only clears primary calendars; use 'primary' or the account's own email as calendar_id. Invalid request: { "error": { Google solo vacía el calendario primario; un secundario devuelve error. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CLEAR_CALENDAR
label: "Clear calendar"
description: "Clears a primary calendar by deleting all events from it."
submit: Ejecutar
result: notice
fields:
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_CLEAR_CALENDAR
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
```
