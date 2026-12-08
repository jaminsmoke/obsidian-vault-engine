---
tags:
  - composio
  - google-meet-tool
slug: "GOOGLEMEET_LIST_MEMBERS"
toolkit: "googlemeet"
nombre: "List members"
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
estado: "completado"
verificado: true
aliases:
  - "List members"
---

# List members

Tool `GOOGLEMEET_LIST_MEMBERS` · lectura · Miembros.

Parte de [[Google Meet]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`, `table`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada con un espacio de prueba el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> {}

## Formulario

```composio
type: form
tool: GOOGLEMEET_LIST_MEMBERS
label: "List members"
description: "List configured members of a Google Meet space, including their email and meeting role."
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
tool: GOOGLEMEET_LIST_MEMBERS
label: "Ejecutar"
args:
  parent: "<space_name>"
```
