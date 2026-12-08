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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"calendar":{"1":{"background":"#ac725e","foreground":"#1d1d1d"},"2":{"background":"#d06b64","foreground":"#1d1d1d"},"3":{"background":"#f83a22","fore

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_COLORS_GET
label: "Ejecutar"
args:

```
