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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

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
