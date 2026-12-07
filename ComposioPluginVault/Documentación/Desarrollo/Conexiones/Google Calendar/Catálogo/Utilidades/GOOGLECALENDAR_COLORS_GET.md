---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_COLORS_GET"
toolkit: "googlecalendar"
nombre: "Get color definitions"
familia: "Utilidades"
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
estado: "parcial"
aliases:
  - "Get color definitions"
---

# Get color definitions

Tool `GOOGLECALENDAR_COLORS_GET` · lectura · Utilidades.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_COLORS_GET
label: "Get color definitions"
description: "Returns the color definitions for calendars and events."
submit: Ejecutar
result: notice
fields:
```
