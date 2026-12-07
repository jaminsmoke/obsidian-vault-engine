---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_LIST_TRANSCRIPT_ENTRIES"
toolkit: "googlemeet"
nombre: "List transcript entries"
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
  - "List transcript entries"
---

# List transcript entries

Tool `GOOGLEMEET_LIST_TRANSCRIPT_ENTRIES` · lectura · Transcripciones.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_LIST_TRANSCRIPT_ENTRIES
label: "List transcript entries"
description: "Tool to list structured transcript entries (speaker/time/text segments) for a specific Google Meet transcript."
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
tool: GOOGLEMEET_LIST_TRANSCRIPT_ENTRIES
label: "Ejecutar"
args:

```
