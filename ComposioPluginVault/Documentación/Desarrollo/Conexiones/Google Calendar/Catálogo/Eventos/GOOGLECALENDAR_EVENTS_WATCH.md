---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_EVENTS_WATCH"
toolkit: "googlecalendar"
nombre: "Watch events"
familia: "Eventos"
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
  - "Watch events"
---

# Watch events

Tool `GOOGLECALENDAR_EVENTS_WATCH` · escritura · Eventos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. El canal exige una `address` HTTPS; el `id` y el `resourceId` de la respuesta sirven para `CHANNELS_STOP`. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"expiration":"1797273944000","id":"RECURSO_EJEMPLO_08","kind":"api#channel","resourceId":"RECURSO_EJEMPLO_09","resourceUri":"https://www.g

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_EVENTS_WATCH
label: "Watch events"
description: "Watch for changes to Events resources."
submit: Ejecutar
result: notice
fields:
  - key: id
    label: "Id"
    type: text
    required: true
  - key: address
    label: "Address"
    type: text
    required: true
  - key: calendarId
    label: "Calendar Id"
    type: text
    required: true
  - key: type
    label: "Type"
    type: text
    default: "web_hook"
  - key: token
    label: "Token"
    type: text
  - key: payload
    label: "Payload"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_EVENTS_WATCH
label: "Ejecutar"
args:
  calendarId: "<calendar_id>"
  id: "<channel_id>"
  type: "web_hook"
  address: "https://example.com/composio-hook"
```
