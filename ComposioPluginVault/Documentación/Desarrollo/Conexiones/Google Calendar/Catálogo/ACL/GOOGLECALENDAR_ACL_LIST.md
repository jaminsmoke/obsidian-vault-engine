---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_ACL_LIST"
toolkit: "googlecalendar"
nombre: "List acl rules"
familia: "ACL"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - list
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "List acl rules"
---

# List acl rules

Tool `GOOGLECALENDAR_ACL_LIST` · lectura · ACL.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra un calendario secundario y eventos de prueba el 7 de diciembre de 2026. Los eventos usan RFC 3339 para fechas y timeZone aparte.

> [!note] Respuesta verificada
> {"display_url":"https://calendar.google.com/calendar/u/0/r/settings/calendar/b7434d32bcfd02ed5ff7db8d23d719dbce4aa731aceb49f35cfa062299a1bde1%40group.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_ACL_LIST
label: "List acl rules"
description: "Retrieves the list of access control rules (ACLs) for a specified calendar, providing the necessary 'rule_id' values required for updating specific ACL rules."
submit: Ejecutar
result: notice
fields:
  - key: calendarId
    label: "Calendar Id"
    type: text
    required: true
  - key: pageToken
    label: "Page Token"
    type: text
  - key: syncToken
    label: "Sync Token"
    type: text
  - key: maxResults
    label: "Max Results"
    type: number
  - key: showDeleted
    label: "Show Deleted"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_ACL_LIST
label: "Ejecutar"
args:
  calendarId: "<calendar_id>"
```
