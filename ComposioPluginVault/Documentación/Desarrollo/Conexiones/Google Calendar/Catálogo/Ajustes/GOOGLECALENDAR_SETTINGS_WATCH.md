---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_SETTINGS_WATCH"
toolkit: "googlecalendar"
nombre: "Watch settings"
familia: "Ajustes"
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
aliases:
  - "Watch settings"
---

# Watch settings

Tool `GOOGLECALENDAR_SETTINGS_WATCH` · escritura · Ajustes.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":null,"expiration":"1797273946000","id":"prueba-1796669143815-settings","kind":"api#channel","resourceId":"eM7GP4PepYTawSd1t1qJm1i_fh8",

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_SETTINGS_WATCH
label: "Watch settings"
description: "Watch for changes to Settings resources."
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
tool: GOOGLECALENDAR_SETTINGS_WATCH
label: "Ejecutar"
args:
  id: "<channel_id>"
  type: "web_hook"
  address: "https://example.com/composio-hook"
```
