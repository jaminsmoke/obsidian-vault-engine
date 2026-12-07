---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_GET_CALENDAR_PROFILE"
toolkit: "googlecalendar"
nombre: "Get calendar profile (deprecated)"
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
  - "Get calendar profile (deprecated)"
---

# Get calendar profile (deprecated)

Tool `GOOGLECALENDAR_GET_CALENDAR_PROFILE` · lectura · Calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_GET_CALENDAR_PROFILE
label: "Get calendar profile (deprecated)"
description: "DEPRECATED: Use CalendarListGet instead."
submit: Ejecutar
result: notice
fields:
```
