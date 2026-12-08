---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CREATE_CALENDAR"
toolkit: "googlecalendar"
nombre: "Create a new calendar"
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
  - "Create a new calendar"
---

# Create a new calendar

Tool `GOOGLECALENDAR_CREATE_CALENDAR` · escritura · Calendarios.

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
tool: GOOGLECALENDAR_CREATE_CALENDAR
label: "Create a new calendar"
description: "Creates a new secondary Google Calendar with the specified title and optional settings."
submit: Ejecutar
result: notice
fields:
  - key: summary
    label: "Summary"
    type: textarea
    required: true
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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_CREATE_CALENDAR
label: "Ejecutar"
args:
  summary: "Prueba Composio — Calendar"
```
