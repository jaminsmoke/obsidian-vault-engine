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
estado: "completado"
verificado: true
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
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":"https://calendar.google.com/calendar/u/0/r/settings/calendar/b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1%40group.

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

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_ACL_GET
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  rule_id: "<rule_id>"
```
