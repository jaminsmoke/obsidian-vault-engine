---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_ACL_DELETE"
toolkit: "googlecalendar"
nombre: "Delete acl rule"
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
  - "Delete acl rule"
---

# Delete acl rule

Tool `GOOGLECALENDAR_ACL_DELETE` · escritura · ACL.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_ACL_DELETE
label: "Delete acl rule"
description: "Deletes an access control rule from a Google Calendar."
submit: Ejecutar
result: notice
fields:
  - key: rule_id
    label: "Rule Id"
    type: text
    required: true
  - key: calendar_id
    label: "Calendar Id"
    type: text
    required: true
```
