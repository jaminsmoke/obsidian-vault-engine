---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_STATUS_CHECK_CONTEXTS"
nombre: "Añadir contextos de estado obligatorios"
familia: "Checks y estado"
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
  - "Añadir contextos de estado obligatorios"
---

# Añadir contextos de estado obligatorios

Tool `GITHUB_ADD_STATUS_CHECK_CONTEXTS` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_STATUS_CHECK_CONTEXTS`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `contexts` va en `args` porque el formulario envía texto. La rama debe estar protegida.

Suma checks de estado a la lista de obligatorios de una rama protegida.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_STATUS_CHECK_CONTEXTS
label: Añadir contextos de estado obligatorios
description: Suma checks de estado a la lista de obligatorios de una rama protegida.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: branch
    label: "Rama"
    required: true
    default: "main"
args:
  contexts: ["ci/build"]
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
