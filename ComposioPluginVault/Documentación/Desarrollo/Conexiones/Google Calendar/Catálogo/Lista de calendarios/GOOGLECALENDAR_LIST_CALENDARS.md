---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_LIST_CALENDARS"
toolkit: "googlecalendar"
nombre: "List google calendars"
familia: "Lista de calendarios"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List google calendars"
---

# List google calendars

Tool `GOOGLECALENDAR_LIST_CALENDARS` · lectura · Lista de calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"calendars":[{"accessRole":"owner","backgroundColor":"#9fe1e7","colorId":"14","conferenceProperties":{"allowedConferenceSolutionTypes":["hangoutsMeet

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_LIST_CALENDARS
label: "List google calendars"
description: "Lists calendars accessible through the connected user's CalendarList, returning IDs and user-specific metadata such as access role, color, visibility, selection, and reminders."
submit: Ejecutar
result: notice
fields:
  - key: page_token
    label: "Page Token"
    type: text
  - key: sync_token
    label: "Sync Token"
    type: text
  - key: max_results
    label: "Max Results"
    type: number
    default: 100
  - key: show_hidden
    label: "Show Hidden"
    type: toggle
    default: false
  - key: show_deleted
    label: "Show Deleted"
    type: toggle
    default: false
  - key: min_access_role
    label: "Min Access Role"
    type: select
    options:
      - freeBusyReader
      - reader
      - writerWithoutPrivateAccess
      - writer
      - owner
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_LIST_CALENDARS
label: "Ejecutar"
args:
  max_results: 20
```
