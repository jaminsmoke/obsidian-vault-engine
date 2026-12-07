---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_COMMIT_STATUS"
nombre: "Crear un estado de commit"
familia: "Commits y git"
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
  - "Crear un estado de commit"
---

# Crear un estado de commit

Tool `GITHUB_CREATE_A_COMMIT_STATUS` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_COMMIT_STATUS`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `state` es `error`, `failure`, `pending` o `success`; `context` distingue estados del mismo SHA (por defecto `default`) y hay un máximo de 1.000 por contexto.

Publica un estado de CI sobre un commit concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_COMMIT_STATUS
label: Crear un estado de commit
description: Publica un estado de CI sobre un commit concreto.
submit: Publicar estado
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
  - key: sha
    label: "SHA del commit"
    required: true
    default: "72b41822008e4268c6d2f79254556fc4ba02c81e"
  - key: state
    label: "Estado"
    type: select
    options:
      - success
      - failure
      - pending
      - error
    required: true
    default: "success"
  - key: context
    label: "Contexto"
    default: "default"
  - key: description
    label: "Descripción"
  - key: target_url
    label: "URL de detalles"
```

> [!warning] Escritura
> Cambia el estado que ven los checks y puede desbloquear o bloquear una fusión. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
