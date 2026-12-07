---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_STATUS_CHECK_CONTEXTS"
nombre: "Fijar los contextos de estado obligatorios"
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
  - "Fijar los contextos de estado obligatorios"
---

# Fijar los contextos de estado obligatorios

Tool `GITHUB_SET_STATUS_CHECK_CONTEXTS` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_STATUS_CHECK_CONTEXTS`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Los contextos van en `args` y reemplazan a los anteriores.

Sustituye la lista completa de checks obligatorios de la rama.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_STATUS_CHECK_CONTEXTS
label: Fijar los contextos de estado obligatorios
description: Sustituye la lista completa de checks obligatorios de la rama.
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

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Sustituye la lista: cualquier contexto que no esté deja de ser obligatorio.
