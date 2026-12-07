---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_TRANSCRIPT_ENTRY"
toolkit: "googlemeet"
nombre: "Get transcript entry"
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
  - "Get transcript entry"
---

# Get transcript entry

Tool `GOOGLEMEET_GET_TRANSCRIPT_ENTRY` · lectura · Transcripciones.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_TRANSCRIPT_ENTRY
label: "Get transcript entry"
description: "Fetches a single transcript entry by resource name for targeted inspection or incremental processing."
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
tool: GOOGLEMEET_GET_TRANSCRIPT_ENTRY
label: "Ejecutar"
args:

```
