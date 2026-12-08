---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_CHANNELS_STOP"
toolkit: "googlecalendar"
nombre: "Stop channel"
familia: "Canales"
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
  - "Stop channel"
---

# Stop channel

Tool `GOOGLECALENDAR_CHANNELS_STOP` · escritura · Canales.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":null,"success":true}

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_CHANNELS_STOP
label: "Stop channel"
description: "Tool to stop watching resources through a notification channel."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: resourceId
    label: "Resource Id"
    type: text
    required: true
  - key: token
    label: "Token"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_CHANNELS_STOP
label: "Ejecutar"
args:
  id: "<channel_id>"
  resourceId: "<resource_id>"
```
