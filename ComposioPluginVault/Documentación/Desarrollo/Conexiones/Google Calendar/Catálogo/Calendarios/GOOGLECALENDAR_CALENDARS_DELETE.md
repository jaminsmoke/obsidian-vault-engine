---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CALENDARS_DELETE"
toolkit: "googlecalendar"
nombre: "Delete calendar"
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
  - "Delete calendar"
---

# Delete calendar

Tool `GOOGLECALENDAR_CALENDARS_DELETE` · escritura · Calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {}

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CALENDARS_DELETE
label: "Delete calendar"
description: "Deletes a secondary calendar that you own or have delete permissions on."
submit: Ejecutar
result: notice
fields:
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_CALENDARS_DELETE
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
```
