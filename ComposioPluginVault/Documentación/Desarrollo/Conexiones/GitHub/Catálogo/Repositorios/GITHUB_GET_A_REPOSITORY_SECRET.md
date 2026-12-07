---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_SECRET"
nombre: "Ver un secreto de Actions del repositorio"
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
  - "Ver un secreto de Actions del repositorio"
---

# Ver un secreto de Actions del repositorio

Tool `GITHUB_GET_A_REPOSITORY_SECRET` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_SECRET`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; la rama debe tener protección de rama configurada
- **Limitaciones**: El nombre se envía tal cual y distingue mayúsculas; si no existe responde 404. El valor solo se puede sobrescribir, no leer.

Devuelve los metadatos de un secreto de Actions del repositorio, nunca su valor.

> [!note] Respuesta verificada
> Con el secreto `TEST` creado devuelve `{ "name": "TEST", "created_at": "2026-12-07T10:22:18Z", "updated_at": "2026-12-07T10:22:18Z" }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_A_REPOSITORY_SECRET
label: Ver un secreto de Actions del repositorio
description: Devuelve los metadatos de un secreto de Actions del repositorio, nunca su valor.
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
