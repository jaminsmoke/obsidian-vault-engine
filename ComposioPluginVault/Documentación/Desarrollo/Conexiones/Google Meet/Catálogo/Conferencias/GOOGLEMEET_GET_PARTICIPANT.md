---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_PARTICIPANT"
toolkit: "googlemeet"
nombre: "Get participant"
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
  - "Get participant"
---

# Get participant

Tool `GOOGLEMEET_GET_PARTICIPANT` · lectura · Conferencias.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_PARTICIPANT
label: "Get participant"
description: "Get a Google Meet conference participant by resource name, including their identity and first-join/last-leave times."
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
tool: GOOGLEMEET_GET_PARTICIPANT
label: "Ejecutar"
args:

```
