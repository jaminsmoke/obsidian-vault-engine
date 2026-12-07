---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_LABEL"
nombre: "Crear etiqueta"
familia: "Issues"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Crear etiqueta"
---
# Crear etiqueta

Tool `GITHUB_CREATE_A_LABEL` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_LABEL`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El color va sin `#`, en hexadecimal de seis dígitos. Si la etiqueta ya existe, la API devuelve 422.

Crea una etiqueta nueva en el repositorio con nombre, color y descripción.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_LABEL
label: "Crear etiqueta"
description: "Crea una etiqueta nueva en el repositorio con nombre, color y descripción."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: triage
  - key: color
    label: "Color"
    required: true
    default: 0e8a16
    placeholder: "0e8a16"
  - key: description
    label: "Descripción"
    placeholder: "Pendiente de revisar"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
