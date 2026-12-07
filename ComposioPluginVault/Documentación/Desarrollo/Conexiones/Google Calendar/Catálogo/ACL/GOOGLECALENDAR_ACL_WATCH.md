---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_ACL_WATCH"
toolkit: "googlecalendar"
nombre: "Watch acl changes"
familia: "ACL"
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
  - "Watch acl changes"
---

# Watch acl changes

Tool `GOOGLECALENDAR_ACL_WATCH` · escritura · ACL.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_ACL_WATCH
label: "Watch acl changes"
description: "Tool to watch for changes to ACL resources."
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
```
