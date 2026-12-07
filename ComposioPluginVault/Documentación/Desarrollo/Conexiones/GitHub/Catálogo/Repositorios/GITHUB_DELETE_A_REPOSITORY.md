---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REPOSITORY"
nombre: "Delete a repository"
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
  - "Borrar un repositorio"
---

# Borrar un repositorio

Tool `GITHUB_DELETE_A_REPOSITORY` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REPOSITORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. El token de GitHub conectado (OAuth de Composio, scopes `codespace, gist, notifications, project, repo, user, workflow`) **no incluye `delete_repo`**, así que la API responde 403 «Must have admin rights to Repository» incluso con el repositorio propio y siendo su creador. Para que funcione, la credencial necesita el scope `delete_repo`.

```composio
type: form
tool: GITHUB_DELETE_A_REPOSITORY
label: Borrar un repositorio
submit: Ejecutar
description: Borra permanentemente un repositorio.
result: notice
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: "repo-de-prueba"
  required: true
args:

```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Operación destructiva. Comprobado en un repositorio de prueba propio: sin el scope `delete_repo` la API responde 403.
