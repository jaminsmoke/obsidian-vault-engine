---
tags:
  - composio
  - panel
  - github
owner: jaminsmoke
repo: obsidian-vault-engine
---

# 🐙 Issues de GitHub

> [!info] Panel de trabajo
> Vista y creación de issues para el repositorio configurado en las propiedades `owner` y `repo`. Cambia esas dos propiedades para apuntar a otro repositorio.

## Estado del repositorio

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
label: Repositorio
refresh: open
ttl: 300
props:
  - path: full_name
    label: Repositorio
    format: link
    hrefPath: html_url
  - path: description
    label: Descripción
  - path: open_issues_count
    label: Issues abiertos
    format: number
    decimals: 0
  - path: default_branch
    label: Rama por defecto
  - path: pushed_at
    label: Último push
    format: relative
args:
  owner: "{{frontmatter.owner}}"
  repo: "{{frontmatter.repo}}"
```

## Issues abiertos

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_ISSUES
path: issues
label: Issues abiertos
link: "{{html_url}}"
limit: 20
empty: Sin issues abiertos.
refresh: open
ttl: 120
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Autor
    path: user.login
  - label: Comentarios
    path: comments
    format: number
    decimals: 0
  - label: Actualizado
    path: updated_at
    format: relative
args:
  owner: "{{frontmatter.owner}}"
  repo: "{{frontmatter.repo}}"
  state: open
  per_page: 20
```

## Crear issue

```composio
type: form
tool: GITHUB_CREATE_AN_ISSUE
label: Nuevo issue
description: El issue se crea en el repositorio configurado arriba.
submit: Crear issue
result: notice
successMessage: Issue creado.
fields:
  - key: title
    label: Título
    placeholder: Resumen breve del problema
    required: true
  - key: body
    label: Descripción
    type: textarea
    placeholder: Qué pasa, qué esperabas y cómo reproducirlo
    required: true
args:
  owner: "{{frontmatter.owner}}"
  repo: "{{frontmatter.repo}}"
```

> [!warning] Escritura
> Requiere activar **Permitir acciones de escritura** en Ajustes → Vault Engine. Al enviar, pide confirmación con los argumentos antes de crear el issue.

---

← [[ObsidianVaultEngine/Público/Documental/Inicio]] · [[GitHub]] · [[GITHUB_LIST_REPOSITORY_ISSUES|Issues]]
