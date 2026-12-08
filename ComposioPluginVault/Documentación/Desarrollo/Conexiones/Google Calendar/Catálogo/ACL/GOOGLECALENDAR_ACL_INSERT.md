---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_ACL_INSERT"
toolkit: "googlecalendar"
nombre: "Create acl rule"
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
estado: "completado"
verificado: true
aliases:
  - "Create acl rule"
---

# Create acl rule

Tool `GOOGLECALENDAR_ACL_INSERT` · escritura · ACL.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Con `scope.type` `default` se crea la regla pública; una regla para el propio dueño da `cannotChangeOwnAcl`. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":null,"etag":"\"00001796669133080447\"","id":"default","kind":"calendar#aclRule","role":"freeBusyReader","scope":{"type":"default","valu

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_ACL_INSERT
label: "Create acl rule"
description: "Creates an access control rule for a calendar."
submit: Ejecutar
result: notice
fields:
  - key: role
    label: "Role"
    type: select
    options:
      - none
      - freeBusyReader
      - reader
      - writer
      - owner
    required: true
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
  - key: send_notifications
    label: "Send Notifications"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_ACL_INSERT
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  role: "freeBusyReader"
  scope: {"type":"default"}
```
