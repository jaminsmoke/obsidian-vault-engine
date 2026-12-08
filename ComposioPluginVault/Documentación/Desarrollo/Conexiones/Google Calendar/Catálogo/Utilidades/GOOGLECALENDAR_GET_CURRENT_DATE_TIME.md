---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_GET_CURRENT_DATE_TIME"
toolkit: "googlecalendar"
nombre: "Get current date and time"
familia: "Utilidades"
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
  - "Get current date and time"
---

# Get current date and time

Tool `GOOGLECALENDAR_GET_CURRENT_DATE_TIME` · lectura · Utilidades.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"current_datetime":"2026-12-07T19:45:40.654373+01:00","display_url":null,"yyyymmdd_datetime":"2026,12,7,19,45,40"}

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_GET_CURRENT_DATE_TIME
label: "Get current date and time"
description: "Gets the current date and time, allowing for a specific timezone offset."
submit: Ejecutar
result: notice
fields:
  - key: timezone
    label: "Timezone"
    type: text
    default: 0
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_GET_CURRENT_DATE_TIME
label: "Ejecutar"
args:
  timezone: "Europe/Madrid"
```
