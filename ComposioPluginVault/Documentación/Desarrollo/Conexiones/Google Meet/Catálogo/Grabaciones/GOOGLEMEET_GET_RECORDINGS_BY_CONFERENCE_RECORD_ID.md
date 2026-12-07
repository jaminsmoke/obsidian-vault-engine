---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_RECORDINGS_BY_CONFERENCE_RECORD_ID"
toolkit: "googlemeet"
nombre: "Get recordings by conference record id"
familia: "Grabaciones"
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
  - "Get recordings by conference record id"
---

# Get recordings by conference record id

Tool `GOOGLEMEET_GET_RECORDINGS_BY_CONFERENCE_RECORD_ID` · lectura · Grabaciones.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_RECORDINGS_BY_CONFERENCE_RECORD_ID
label: "Get recordings by conference record id"
description: "Retrieves recordings from Google Meet for a given conference record ID."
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
tool: GOOGLEMEET_GET_RECORDINGS_BY_CONFERENCE_RECORD_ID
label: "Ejecutar"
args:

```
