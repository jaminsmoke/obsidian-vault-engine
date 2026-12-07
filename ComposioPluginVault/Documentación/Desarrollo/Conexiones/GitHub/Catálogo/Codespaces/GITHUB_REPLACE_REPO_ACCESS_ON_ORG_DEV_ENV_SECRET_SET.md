---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPLACE_REPO_ACCESS_ON_ORG_DEV_ENV_SECRET_SET"
nombre: "Definir repositorios de un secreto"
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
  - "Definir repositorios de un secreto"
---

# Definir repositorios de un secreto

Tool `GITHUB_REPLACE_REPO_ACCESS_ON_ORG_DEV_ENV_SECRET_SET` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPLACE_REPO_ACCESS_ON_ORG_DEV_ENV_SECRET_SET`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: falta `admin:org`. **Reemplaza** la lista completa: `selected_repository_ids` son ids numéricos y van en `args`.

Define qué repositorios pueden usar un secreto de Codespaces de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPLACE_REPO_ACCESS_ON_ORG_DEV_ENV_SECRET_SET
label: Definir repositorios de un secreto
description: Define qué repositorios pueden usar un secreto de Codespaces de la organización.
submit: Guardar repositorios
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
args:
  selected_repository_ids:
    - 123456789
```

> [!warning] Escritura
> Los repositorios omitidos pierden el secreto y sus codespaces fallarán. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
