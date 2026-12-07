---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_SECRET_SECURELY"
nombre: "Ver un secreto de Dependabot del repositorio"
familia: "Repositorios"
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
  - "Ver un secreto de Dependabot del repositorio"
---

# Ver un secreto de Dependabot del repositorio

Tool `GITHUB_GET_REPOSITORY_SECRET_SECURELY` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_SECRET_SECURELY`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; la rama debe tener protección de rama configurada
- **Limitaciones**: Es la variante de Dependabot, no la de Actions: un secreto creado solo para Actions responde 404 aquí. Necesita administración del repositorio.

Devuelve los metadatos de un secreto de Dependabot, sin su valor.

> [!note] Respuesta verificada
> Con el secreto de Dependabot `TEST` devuelve `{ "name": "TEST", "created_at": "2026-12-07T10:22:19Z", "updated_at": "2026-12-07T10:22:19Z" }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_REPOSITORY_SECRET_SECURELY
label: Ver un secreto de Dependabot del repositorio
description: Devuelve los metadatos de un secreto de Dependabot, sin su valor.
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
  - key: secret_name
    label: "Nombre del secreto"
    required: true
    default: "TEST"
```
