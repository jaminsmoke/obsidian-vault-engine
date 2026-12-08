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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"accessRole":"owner","backgroundColor":"#9fe1e7","colorId":"14","conferenceProperties":{"allowedConferenceSolutionTypes":["hangoutsMeet"]},"defaultRe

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_GET_CALENDAR_PROFILE
label: "Ejecutar"
args:

```
