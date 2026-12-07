---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_LIST_CALENDAR_RESOURCES"
toolkit: "googlecalendar"
nombre: "List calendar resources"
familia: "Recursos"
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
estado: "parcial"
aliases:
  - "List calendar resources"
---

# List calendar resources

Tool `GOOGLECALENDAR_LIST_CALENDAR_RESOURCES` · lectura · Recursos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: { "error": { "code": 403, "message": "Request had insufficient authentication scopes.", "errors": [ { "message": "Insufficient Permission", "domain":  Igual que `LIST_BUILDINGS`: solo Workspace, 403 en cuentas personales. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_LIST_CALENDAR_RESOURCES
label: "List calendar resources"
description: "Retrieves calendar resources (such as conference rooms) from a Google Workspace domain using the Admin SDK Directory API."
submit: Ejecutar
result: notice
fields:
  - key: query
    label: "Query"
    type: text
  - key: orderBy
    label: "Order By"
    type: text
  - key: customer
    label: "Customer"
    type: text
    default: "my_customer"
  - key: pageToken
    label: "Page Token"
    type: text
  - key: maxResults
    label: "Max Results"
    type: number
    default: 25
```

## Ejemplo

```composio
type: button
tool: GOOGLECALENDAR_LIST_CALENDAR_RESOURCES
label: "Ejecutar"
args:

```
