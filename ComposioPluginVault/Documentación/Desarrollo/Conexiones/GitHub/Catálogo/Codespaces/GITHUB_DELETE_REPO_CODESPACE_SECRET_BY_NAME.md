---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_REPO_CODESPACE_SECRET_BY_NAME"
nombre: "Borrar un secreto de codespace"
familia: "Codespaces"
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
  - "Borrar un secreto de codespace"
---

# Borrar un secreto de codespace

Tool `GITHUB_DELETE_REPO_CODESPACE_SECRET_BY_NAME` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_REPO_CODESPACE_SECRET_BY_NAME`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente: si el secreto no existe responde igual. Los codespaces existentes dejan de recibirlo al recrearse.

Elimina un secreto de Codespaces de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_REPO_CODESPACE_SECRET_BY_NAME
label: Borrar un secreto de codespace
description: Elimina un secreto de Codespaces de un repositorio.
submit: Borrar secreto
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "TOKEN_PRUEBA"
```

> [!danger] Escritura destructiva
> Los codespaces que dependían del secreto fallarán al reconstruirse. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
