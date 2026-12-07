---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_PATCH_CALENDAR"
toolkit: "googlecalendar"
nombre: "Patch calendar"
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
  - "Patch calendar"
---

# Patch calendar

Tool `GOOGLECALENDAR_PATCH_CALENDAR` · escritura · Calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_PATCH_CALENDAR
label: "Patch calendar"
description: "Partially updates (PATCHes) an existing Google Calendar, modifying only the fields provided."
submit: Ejecutar
result: notice
fields:
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
  - key: summary
    label: "Summary"
    type: textarea
  - key: location
    label: "Location"
    type: text
  - key: timezone
    label: "Timezone"
    type: text
  - key: description
    label: "Description"
    type: textarea
```
