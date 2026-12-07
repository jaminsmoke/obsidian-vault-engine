---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_UPDATE_MEMBER"
toolkit: "googlemeet"
nombre: "Update google meet member"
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
  - "Update google meet member"
---

# Update google meet member

Tool `GOOGLEMEET_UPDATE_MEMBER` · escritura · Miembros.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: La cuenta es personal y Meet no permite añadir miembros sin Workspace (403).

## Formulario

```composio
type: form
tool: GOOGLEMEET_UPDATE_MEMBER
label: "Update google meet member"
description: "Update an existing Google Meet space member's email or meeting role."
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
tool: GOOGLEMEET_UPDATE_MEMBER
label: "Ejecutar"
args:

```
