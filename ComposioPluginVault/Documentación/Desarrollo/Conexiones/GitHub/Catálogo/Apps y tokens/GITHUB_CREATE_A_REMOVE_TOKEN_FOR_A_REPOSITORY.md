---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REMOVE_TOKEN_FOR_A_REPOSITORY"
nombre: "Token para quitar un runner"
familia: "Apps y tokens"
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
  - "Token para quitar un runner"
---

# Token para quitar un runner

Tool `GITHUB_CREATE_A_REMOVE_TOKEN_FOR_A_REPOSITORY` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REMOVE_TOKEN_FOR_A_REPOSITORY`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Devuelve un token de una hora que solo sirve para **desregistrar** un runner autohospedado del repositorio, no para la API general.

Genera el token temporal para eliminar un runner autohospedado.

> [!info] Autenticación
> Token de usuario con administración del repositorio; el token devuelto caduca en una hora y es de un solo uso previsto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REMOVE_TOKEN_FOR_A_REPOSITORY
label: Token para quitar un runner
description: Genera el token temporal para eliminar un runner autohospedado.
submit: Generar token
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
```

> [!warning] Escritura
> El token permite desregistrar runners de ese repositorio durante una hora; no lo dejes en la nota. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
