---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REPOSITORY_SECRET"
nombre: "Delete a repository secret"
familia: "Repositorios"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Borrar un secreto"
---

# Borrar un secreto

Tool `GITHUB_DELETE_A_REPOSITORY_SECRET` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REPOSITORY_SECRET`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_DELETE_A_REPOSITORY_SECRET
label: Borrar un secreto
submit: Ejecutar
description: Borra un secreto de Actions del repositorio.
result: notice
fields:
- key: secret_name
  label: Nombre del secreto
  default: "EJEMPLO_TOKEN"
  required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.
