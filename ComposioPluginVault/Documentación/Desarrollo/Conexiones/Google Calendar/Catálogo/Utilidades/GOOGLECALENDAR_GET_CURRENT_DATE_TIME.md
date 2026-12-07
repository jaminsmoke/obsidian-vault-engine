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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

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
