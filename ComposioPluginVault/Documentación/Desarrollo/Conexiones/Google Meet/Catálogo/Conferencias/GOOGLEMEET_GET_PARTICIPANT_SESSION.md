---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_PARTICIPANT_SESSION"
toolkit: "googlemeet"
nombre: "Get participant details"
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
  - "Get participant details"
---

# Get participant details

Tool `GOOGLEMEET_GET_PARTICIPANT_SESSION` · lectura · Conferencias.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_PARTICIPANT_SESSION
label: "Get participant details"
description: "Retrieves detailed information about a specific participant session from a Google Meet conference record."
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
tool: GOOGLEMEET_GET_PARTICIPANT_SESSION
label: "Ejecutar"
args:

```
