---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_CHECK_SUITE"
nombre: "Crear una suite de comprobaciones"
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
  - "Crear una suite de comprobaciones"
---

# Crear una suite de comprobaciones

Tool `GITHUB_CREATE_A_CHECK_SUITE` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_CHECK_SUITE`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. La API de comprobaciones exige un token de GitHub App: con el token de usuario de la conexión responde 403, así que solo se documenta el formulario.

Crea una suite para agrupar comprobaciones sobre un commit.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_CHECK_SUITE
label: Crear una suite de comprobaciones
description: Crea una suite para agrupar comprobaciones sobre un commit.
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
  - key: head_sha
    label: "Commit"
    required: true
    default: "aeed19e379a1369569a52e74471f00bbef605950"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
