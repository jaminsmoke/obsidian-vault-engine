---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_CONFERENCE_RECORD_BY_NAME"
toolkit: "googlemeet"
nombre: "Get conference record by name"
familia: "Conferencias"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
  - table
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Get conference record by name"
---

# Get conference record by name

Tool `GOOGLEMEET_GET_CONFERENCE_RECORD_BY_NAME` · lectura · Conferencias.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_CONFERENCE_RECORD_BY_NAME
label: "Get conference record by name"
description: "Tool to get a specific conference record by its resource name."
submit: Ejecutar
result: notice
fields:
  - key: argumentos
    label: "Argumentos JSON"
    type: textarea
```

## Ejemplo

```composio
type: button
tool: GOOGLEMEET_GET_CONFERENCE_RECORD_BY_NAME
label: "Ejecutar"
args:

```
