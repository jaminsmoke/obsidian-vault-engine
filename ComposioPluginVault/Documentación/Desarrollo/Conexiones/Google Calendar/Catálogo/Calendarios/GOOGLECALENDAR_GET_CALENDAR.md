---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_GET_CALENDAR"
toolkit: "googlecalendar"
nombre: "Get google calendar"
familia: "Calendarios"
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
estado: "completado"
verificado: true
aliases:
  - "Get google calendar"
---

# Get google calendar

Tool `GOOGLECALENDAR_GET_CALENDAR` · lectura · Calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"calendar_data":{"conferenceProperties":{"allowedConferenceSolutionTypes":["hangoutsMeet"]},"dataOwner":"usuario-02@example.com","etag":"\"O8KdJvletaKo

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_GET_CALENDAR
label: "Get google calendar"
description: "Gets canonical metadata for one Google Calendar, defaulting to the authenticated user's primary calendar."
submit: Ejecutar
result: notice
fields:
  - key: calendar_id
    label: "Calendar Id"
    type: text
    default: "primary"
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_GET_CALENDAR
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
```
