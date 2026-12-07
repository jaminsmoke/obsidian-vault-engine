---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_REPO_FROM_ORG_DEV_ENV_SECRET"
nombre: "Quitar un repositorio de un secreto"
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
  - "Quitar un repositorio de un secreto"
---

# Quitar un repositorio de un secreto

Tool `GITHUB_REMOVE_REPO_FROM_ORG_DEV_ENV_SECRET` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_REPO_FROM_ORG_DEV_ENV_SECRET`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Quita el acceso de un solo repositorio; el secreto y el resto de repositorios no cambian.

Retira el acceso de un repositorio a un secreto de organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_REPO_FROM_ORG_DEV_ENV_SECRET
label: Quitar un repositorio de un secreto
description: Retira el acceso de un repositorio a un secreto de organización.
submit: Quitar repositorio
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "TOKEN_PRUEBA"
  - key: repository_id
    label: "ID del repositorio"
    type: number
    required: true
    default: "123456789"
```

> [!warning] Escritura
> Ese repositorio deja de recibir el secreto al recrear sus codespaces. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
