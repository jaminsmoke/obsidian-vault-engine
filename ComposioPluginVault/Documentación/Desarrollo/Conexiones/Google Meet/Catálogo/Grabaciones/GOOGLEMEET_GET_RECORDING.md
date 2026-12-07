---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_RECORDING"
toolkit: "googlemeet"
nombre: "Get recording"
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
  - "Get recording"
---

# Get recording

Tool `GOOGLEMEET_GET_RECORDING` · lectura · Grabaciones.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_RECORDING
label: "Get recording"
description: "Get a Google Meet recording's metadata by resource name, including its state, timestamps, and Google Drive destination when available."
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
tool: GOOGLEMEET_GET_RECORDING
label: "Ejecutar"
args:

```
