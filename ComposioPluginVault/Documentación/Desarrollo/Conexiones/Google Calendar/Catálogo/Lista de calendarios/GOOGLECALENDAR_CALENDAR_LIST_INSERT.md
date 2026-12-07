---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CALENDAR_LIST_INSERT"
toolkit: "googlecalendar"
nombre: "Insert calendar into list"
familia: "Lista de calendarios"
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
  - "Insert calendar into list"
---

# Insert calendar into list

Tool `GOOGLECALENDAR_CALENDAR_LIST_INSERT` · escritura · Lista de calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CALENDAR_LIST_INSERT
label: "Insert calendar into list"
description: "Inserts an existing calendar into the user's calendar list, with optional display settings."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: hidden
    label: "Hidden"
    type: toggle
  - key: colorId
    label: "Color Id"
    type: text
  - key: selected
    label: "Selected"
    type: toggle
  - key: backgroundColor
    label: "Background Color"
    type: text
  - key: foregroundColor
    label: "Foreground Color"
    type: text
```
