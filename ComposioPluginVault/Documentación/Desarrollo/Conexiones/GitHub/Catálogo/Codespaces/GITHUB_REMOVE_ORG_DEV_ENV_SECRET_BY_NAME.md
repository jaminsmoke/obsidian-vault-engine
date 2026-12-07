---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_ORG_DEV_ENV_SECRET_BY_NAME"
nombre: "Borrar un secreto de organización"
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
  - "Borrar un secreto de organización"
---

# Borrar un secreto de organización

Tool `GITHUB_REMOVE_ORG_DEV_ENV_SECRET_BY_NAME` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_ORG_DEV_ENV_SECRET_BY_NAME`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. Es idempotente; afecta a todos los codespaces que usan ese secreto en la organización.

Elimina un secreto de Codespaces de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_ORG_DEV_ENV_SECRET_BY_NAME
label: Borrar un secreto de organización
description: Elimina un secreto de Codespaces de la organización.
submit: Borrar secreto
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
```

> [!danger] Escritura destructiva
> Rompe los codespaces de toda la organización que usaban el secreto. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
