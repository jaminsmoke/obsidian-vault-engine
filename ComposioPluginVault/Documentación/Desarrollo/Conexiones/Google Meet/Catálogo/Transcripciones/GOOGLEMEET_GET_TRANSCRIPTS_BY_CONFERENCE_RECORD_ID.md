---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_TRANSCRIPTS_BY_CONFERENCE_RECORD_ID"
toolkit: "googlemeet"
nombre: "Get transcripts by conference record id"
familia: "Transcripciones"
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
  - "Get transcripts by conference record id"
---

# Get transcripts by conference record id

Tool `GOOGLEMEET_GET_TRANSCRIPTS_BY_CONFERENCE_RECORD_ID` · lectura · Transcripciones.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_TRANSCRIPTS_BY_CONFERENCE_RECORD_ID
label: "Get transcripts by conference record id"
description: "Lists a page of transcripts for a Google Meet conference record, with a continuation token when more results are available."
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
tool: GOOGLEMEET_GET_TRANSCRIPTS_BY_CONFERENCE_RECORD_ID
label: "Ejecutar"
args:

```
