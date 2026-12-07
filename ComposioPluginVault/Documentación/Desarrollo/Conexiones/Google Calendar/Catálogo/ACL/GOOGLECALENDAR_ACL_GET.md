---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_ACL_GET"
toolkit: "googlecalendar"
nombre: "Get acl rule"
familia: "ACL"
tipo: "lectura"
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
  - "Get acl rule"
---

# Get acl rule

Tool `GOOGLECALENDAR_ACL_GET` · lectura · ACL.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar contra el calendario conectado: la ficha sale del esquema, falta ejecutarla. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_ACL_GET
label: "Get acl rule"
description: "Retrieves a specific access control rule for a calendar."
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
