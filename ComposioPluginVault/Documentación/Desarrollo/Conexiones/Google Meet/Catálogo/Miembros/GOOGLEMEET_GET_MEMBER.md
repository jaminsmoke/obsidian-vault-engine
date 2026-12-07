---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_GET_MEMBER"
toolkit: "googlemeet"
nombre: "Get member"
familia: "Miembros"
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
  - "Get member"
---

# Get member

Tool `GOOGLEMEET_GET_MEMBER` · lectura · Miembros.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Sin verificar: La cuenta es personal y Meet no permite añadir miembros sin Workspace (403).

## Formulario

```composio
type: form
tool: GOOGLEMEET_GET_MEMBER
label: "Get member"
description: "Get a configured Google Meet space member by resource name, including their email and meeting role."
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
tool: GOOGLEMEET_GET_MEMBER
label: "Ejecutar"
args:

```
