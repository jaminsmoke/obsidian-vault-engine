---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_DELETE_MEMBER"
toolkit: "googlemeet"
nombre: "Delete google meet space member"
familia: "Miembros"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Delete google meet space member"
---

# Delete google meet space member

Tool `GOOGLEMEET_DELETE_MEMBER` · escritura · Miembros.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: La cuenta es personal y Meet no permite añadir miembros sin Workspace (403).

## Formulario

```composio
type: form
tool: GOOGLEMEET_DELETE_MEMBER
label: "Delete google meet space member"
description: "Deletes a member who was previously assigned roles in a Google Meet space."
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
tool: GOOGLEMEET_DELETE_MEMBER
label: "Ejecutar"
args:

```
