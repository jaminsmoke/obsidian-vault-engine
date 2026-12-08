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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":null,"expiration":"1797273945000","id":"RECURSO_EJEMPLO_10","kind":"api#channel","resourceId":"RECURSO_EJEMPLO_11","res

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_CALENDAR_LIST_WATCH
label: "Ejecutar"
args:
  id: "<channel_id>"
  type: "web_hook"
  address: "https://example.com/composio-hook"
```
