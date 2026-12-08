---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_CREATE_MEMBER"
toolkit: "googlemeet"
nombre: "Create member"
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
  - "Create member"
---

# Create member

Tool `GOOGLEMEET_CREATE_MEMBER` · escritura · Miembros.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar: La cuenta es personal y Meet no permite añadir miembros sin Workspace (403).

## Formulario

```composio
type: form
tool: GOOGLEMEET_CREATE_MEMBER
label: "Create member"
description: "Create a member in a Google Meet space, optionally assigning a co-host role."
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
tool: GOOGLEMEET_CREATE_MEMBER
label: "Ejecutar"
args:
  parent: "<space_name>"
  email: "usuario-02@example.com"
  role: "COHOST"
```
