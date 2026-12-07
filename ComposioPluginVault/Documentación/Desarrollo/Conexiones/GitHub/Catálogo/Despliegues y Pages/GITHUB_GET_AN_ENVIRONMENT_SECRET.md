---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ENVIRONMENT_SECRET"
nombre: "Ver un secreto de un entorno"
familia: "Despliegues y Pages"
tipo: "lectura"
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
  - "Ver un secreto de un entorno"
---

# Ver un secreto de un entorno

Tool `GITHUB_GET_AN_ENVIRONMENT_SECRET` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ENVIRONMENT_SECRET`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; el recurso tiene que existir en el entorno indicado
- **Limitaciones**: El entorno debe existir y tener ese secreto; si no, responde 404. Los secretos de entorno solo están disponibles para los jobs que declaran ese entorno.

Devuelve los metadatos de un secreto de entorno, nunca su valor.

> [!note] Respuesta verificada
> En el entorno `produccion` con el secreto `ENVTEST` devuelve `{ "name": "ENVTEST", "created_at": "2026-12-07T10:38:14Z", "updated_at": "2026-12-07T10:38:14Z" }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_AN_ENVIRONMENT_SECRET
label: Ver un secreto de un entorno
description: Devuelve los metadatos de un secreto de entorno, nunca su valor.
submit: Ver secreto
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
  - key: environment_name
    label: "Entorno"
    required: true
    default: "produccion"
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "ENVTEST"
```
