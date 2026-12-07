---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_LIST_PARTICIPANT_SESSIONS"
toolkit: "googlemeet"
nombre: "List participant sessions"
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
  - "List participant sessions"
---

# List participant sessions

Tool `GOOGLEMEET_LIST_PARTICIPANT_SESSIONS` · lectura · Conferencias.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_LIST_PARTICIPANT_SESSIONS
label: "List participant sessions"
description: "Lists a page of participant sessions for a specific participant in a Google Meet conference, including session start and end times."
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
tool: GOOGLEMEET_LIST_PARTICIPANT_SESSIONS
label: "Ejecutar"
args:

```
