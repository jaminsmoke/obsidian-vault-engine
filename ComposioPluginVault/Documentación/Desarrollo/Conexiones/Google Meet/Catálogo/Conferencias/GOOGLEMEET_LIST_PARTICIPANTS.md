---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_LIST_PARTICIPANTS"
toolkit: "googlemeet"
nombre: "List participants"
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
  - "List participants"
---

# List participants

Tool `GOOGLEMEET_LIST_PARTICIPANTS` · lectura · Conferencias.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_LIST_PARTICIPANTS
label: "List participants"
description: "Lists the participants in a conference record."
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
tool: GOOGLEMEET_LIST_PARTICIPANTS
label: "Ejecutar"
args:

```
