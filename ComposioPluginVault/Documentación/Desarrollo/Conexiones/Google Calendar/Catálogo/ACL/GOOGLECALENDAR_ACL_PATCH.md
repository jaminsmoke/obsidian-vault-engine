---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_ACL_PATCH"
toolkit: "googlecalendar"
nombre: "Patch acl rule"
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
  - "Patch acl rule"
---

# Patch acl rule

Tool `GOOGLECALENDAR_ACL_PATCH` · escritura · ACL.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":"https://calendar.google.com/calendar/u/0/r/settings/calendar/b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1%40group.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_ACL_PATCH
label: "Patch acl rule"
description: "Partially updates the role or scope of an existing Google Calendar access control rule."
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
  - key: role
    label: "Role"
    type: text
  - key: send_notifications
    label: "Send Notifications"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_ACL_PATCH
label: "Ejecutar"
args:
  calendar_id: "<calendar_id>"
  rule_id: "<rule_id>"
  role: "reader"
```
