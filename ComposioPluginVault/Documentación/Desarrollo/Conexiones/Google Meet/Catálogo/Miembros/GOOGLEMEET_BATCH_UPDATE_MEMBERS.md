---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_BATCH_UPDATE_MEMBERS"
toolkit: "googlemeet"
nombre: "Batch update google meet members"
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
  - "Batch update google meet members"
---

# Batch update google meet members

Tool `GOOGLEMEET_BATCH_UPDATE_MEMBERS` · escritura · Miembros.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: La cuenta es personal y Meet no permite añadir miembros sin Workspace (403).

## Formulario

```composio
type: form
tool: GOOGLEMEET_BATCH_UPDATE_MEMBERS
label: "Batch update google meet members"
description: "Update 1 to 500 Google Meet members in one space in a single batch."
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
tool: GOOGLEMEET_BATCH_UPDATE_MEMBERS
label: "Ejecutar"
args:

```
