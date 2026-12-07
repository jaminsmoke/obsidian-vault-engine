---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEC_ADVISORIES_UPDATE_REPO_ADVISORY_COMMENT"
nombre: "Editar comentario de un aviso"
familia: "Seguridad"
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
  - "Editar comentario de un aviso"
---
# Editar comentario de un aviso

Tool `GITHUB_SEC_ADVISORIES_UPDATE_REPO_ADVISORY_COMMENT` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SEC_ADVISORIES_UPDATE_REPO_ADVISORY_COMMENT`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita `ghsa_id` y `comment_id` reales; ninguno de los repositorios disponibles tiene avisos.

Cambia el texto de un comentario de un aviso de seguridad del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SEC_ADVISORIES_UPDATE_REPO_ADVISORY_COMMENT
label: "Editar comentario de un aviso"
description: "Cambia el texto de un comentario de un aviso de seguridad del repositorio."
submit: Ejecutar
result: notice
fields:
  - key: ghsa_id
    label: "GHSA"
    required: true
    placeholder: "GHSA-xxxx-xxxx-xxxx"
  - key: comment_id
    label: "Id del comentario"
    required: true
    placeholder: "123456"
  - key: body
    label: "Comentario"
    type: textarea
    required: true
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
