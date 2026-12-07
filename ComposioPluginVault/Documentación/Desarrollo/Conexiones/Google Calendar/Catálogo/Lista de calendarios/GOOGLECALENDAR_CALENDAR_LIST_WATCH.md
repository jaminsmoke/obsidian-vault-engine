---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CALENDAR_LIST_WATCH"
toolkit: "googlecalendar"
nombre: "Watch calendar list"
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
  - "Watch calendar list"
---

# Watch calendar list

Tool `GOOGLECALENDAR_CALENDAR_LIST_WATCH` · escritura · Lista de calendarios.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CALENDAR_LIST_WATCH
label: "Watch calendar list"
description: "Creates a push-notification channel for changes to the user's calendar list."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: type
    label: "Type"
    type: text
    required: true
  - key: address
    label: "Address"
    type: text
    required: true
  - key: token
    label: "Token"
    type: text
  - key: expiration
    label: "Expiration"
    type: number
```
