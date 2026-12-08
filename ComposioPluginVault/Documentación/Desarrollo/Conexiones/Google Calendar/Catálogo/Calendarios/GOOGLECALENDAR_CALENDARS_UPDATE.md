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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"conferenceProperties":{"allowedConferenceSolutionTypes":["hangoutsMeet"]},"dataOwner":"usuario-02@example.com","display_url":"https://calendar.google.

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_CALENDARS_UPDATE
label: "Ejecutar"
args:
  calendarId: "<calendar_id>"
  summary: "Prueba Composio — Calendar"
  timeZone: "Europe/Madrid"
```
