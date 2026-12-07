---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_LIST_RECORDINGS"
toolkit: "googlemeet"
nombre: "List recordings"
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
  - "List recordings"
---

# List recordings

Tool `GOOGLEMEET_LIST_RECORDINGS` · lectura · Grabaciones.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: No hay ninguna conferencia grabada en la cuenta; Google solo crea participantes, grabaciones, notas y transcripciones cuando se celebra una reunión.

## Formulario

```composio
type: form
tool: GOOGLEMEET_LIST_RECORDINGS
label: "List recordings"
description: "Tool to list recording resources from a conference record."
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
tool: GOOGLEMEET_LIST_RECORDINGS
label: "Ejecutar"
args:

```
