---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_DUPLICATE_CALENDAR"
toolkit: "googlecalendar"
nombre: "Create a calendar"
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
  - "Create a calendar"
---

# Create a calendar

Tool `GOOGLECALENDAR_DUPLICATE_CALENDAR` · escritura · Calendarios.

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
tool: GOOGLECALENDAR_DUPLICATE_CALENDAR
label: "Create a calendar"
description: "Creates a new, empty Google Calendar with the specified title (summary)."
submit: Ejecutar
result: notice
fields:
  - key: summary
    label: "Summary"
    type: textarea
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_DUPLICATE_CALENDAR
label: "Ejecutar"
args:
  summary: "Prueba Composio — copia"
```
