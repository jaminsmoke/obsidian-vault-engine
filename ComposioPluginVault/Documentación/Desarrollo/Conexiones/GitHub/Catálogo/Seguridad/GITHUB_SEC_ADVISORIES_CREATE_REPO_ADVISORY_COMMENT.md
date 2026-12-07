---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEC_ADVISORIES_CREATE_REPO_ADVISORY_COMMENT"
nombre: "Comentar un aviso de seguridad"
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
  - "Comentar un aviso de seguridad"
---
# Comentar un aviso de seguridad

Tool `GITHUB_SEC_ADVISORIES_CREATE_REPO_ADVISORY_COMMENT` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SEC_ADVISORIES_CREATE_REPO_ADVISORY_COMMENT`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el `ghsa_id` de un aviso del repositorio; ninguno de los 49 repositorios disponibles tiene avisos.

Añade un comentario a un aviso de seguridad del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SEC_ADVISORIES_CREATE_REPO_ADVISORY_COMMENT
label: "Comentar un aviso de seguridad"
description: "Añade un comentario a un aviso de seguridad del repositorio."
submit: Ejecutar
result: notice
fields:
  - key: ghsa_id
    label: "GHSA"
    required: true
    placeholder: "GHSA-xxxx-xxxx-xxxx"
  - key: body
    label: "Comentario"
    type: textarea
    required: true
    placeholder: "Detalle de la revisión"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
