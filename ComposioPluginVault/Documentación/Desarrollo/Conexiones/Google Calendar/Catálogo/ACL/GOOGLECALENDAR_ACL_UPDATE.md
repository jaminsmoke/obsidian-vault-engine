---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_ACL_UPDATE"
toolkit: "googlecalendar"
nombre: "Update acl rule"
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
  - "Update acl rule"
---

# Update acl rule

Tool `GOOGLECALENDAR_ACL_UPDATE` · escritura · ACL.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_ACL_UPDATE
label: "Update acl rule"
description: "Updates an access control rule for the specified calendar."
submit: Ejecutar
result: notice
fields:
  - key: role
    label: "Role"
    type: text
    required: true
  - key: rule_id
    label: "Rule Id"
    type: text
    required: true
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
  - key: send_notifications
    label: "Send Notifications"
    type: toggle
    default: true
```
