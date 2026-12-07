---
tags:
  - composio
  - google-calendar-tool
slug: "GOOGLECALENDAR_LIST_BUILDINGS"
toolkit: "googlecalendar"
nombre: "List buildings"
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
  - "List buildings"
---

# List buildings

Tool `GOOGLECALENDAR_LIST_BUILDINGS` · lectura · Recursos.

Parte de [[Google Calendar]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `list`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: { "error": { "code": 403, "message": "Request had insufficient authentication scopes.", "errors": [ { "message": "Insufficient Permission", "domain":  Requiere un dominio de Workspace con scopes de admin; con una cuenta de Gmail da 403. Los eventos usan RFC 3339 para fechas y timeZone aparte.

## Formulario

```composio
type: form
tool: GOOGLECALENDAR_LIST_BUILDINGS
label: "List buildings"
description: "Lists a page of buildings for a Google Workspace customer, including available addresses, coordinates, and floor names."
submit: Ejecutar
result: notice
fields:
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
tool: GOOGLECALENDAR_LIST_BUILDINGS
label: "Ejecutar"
args:

```
