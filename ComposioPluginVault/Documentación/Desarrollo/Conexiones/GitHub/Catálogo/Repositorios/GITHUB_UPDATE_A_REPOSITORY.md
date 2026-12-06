---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_REPOSITORY"
nombre: "Update a repository"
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
  - "Actualizar un repositorio"
---

# Actualizar un repositorio

Tool `GITHUB_UPDATE_A_REPOSITORY` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_REPOSITORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con el nombre real del repositorio y confirmación
- **Limitaciones**: `owner` y `repo` deben ser reales; los valores de ejemplo provocan `404`. Un fork público no puede hacerse privado. `allow_forking` solo aplica a repositorios de organización. Los campos vacíos se omiten, así que solo se cambia lo que rellenes. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UPDATE_A_REPOSITORY
label: Actualizar un repositorio
submit: Ejecutar
description: Cambia nombre, descripción, visibilidad y opciones de merge de un repositorio existente.
result: notice
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: name
  label: Nombre nuevo
- key: description
  label: Descripción
- key: homepage
  label: Página principal
- key: visibility
  label: Visibilidad
  type: select
  options:
    - public
    - private
    - internal
- key: private
  label: Privado
  type: checkbox
- key: archived
  label: Archivar
  type: checkbox
- key: default_branch
  label: Rama por defecto
- key: has_issues
  label: Issues activadas
  type: checkbox
  default: true
- key: has_wiki
  label: Wiki activada
  type: checkbox
  default: true
- key: has_projects
  label: Projects activados
  type: checkbox
  default: true
- key: has_pull_requests
  label: Pull requests permitidas
  type: checkbox
  default: true
- key: allow_squash_merge
  label: Permitir squash merge
  type: checkbox
  default: true
- key: allow_merge_commit
  label: Permitir merge commit
  type: checkbox
  default: true
- key: allow_rebase_merge
  label: Permitir rebase merge
  type: checkbox
  default: true
- key: delete_branch_on_merge
  label: Borrar la rama al fusionar
  type: checkbox
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Cambiar la visibilidad o archivar afecta al repositorio de verdad; verifica `owner` y `repo` antes de enviar. No se ejecutó durante la documentación.
