---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_AN_ORGANIZATION_REPOSITORY"
nombre: "Create an organization repository"
familia: "Organizaciones"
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
  - "Create an organization repository"
---

# Create an organization repository

Tool `GITHUB_CREATE_AN_ORGANIZATION_REPOSITORY` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_AN_ORGANIZATION_REPOSITORY`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_AN_ORGANIZATION_REPOSITORY
label: "Create an organization repository"
submit: Ejecutar
description: "Formulario de escritura para Create an organization repository. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "name"
    label: "Nombre"
    required: true
  - key: "private"
    label: "Private"
    type: checkbox
  - key: "team_id"
    label: "Team id"
    type: number
  - key: "has_wiki"
    label: "Has wiki"
    type: checkbox
  - key: "homepage"
    label: "Homepage"
  - key: "auto_init"
    label: "Auto init"
    type: checkbox
  - key: "has_issues"
    label: "Has issues"
    type: checkbox
  - key: "visibility"
    label: "Visibilidad"
    type: select
    options:
      - "public"
      - "private"
  - key: "description"
    label: "Description"
  - key: "is_template"
    label: "Is template"
    type: checkbox
  - key: "has_projects"
    label: "Has projects"
    type: checkbox
  - key: "has_downloads"
    label: "Has downloads"
    type: checkbox
  - key: "allow_auto_merge"
    label: "Allow auto merge"
    type: checkbox
  - key: "license_template"
    label: "License template"
  - key: "custom_properties"
    label: "Custom properties"
  - key: "allow_merge_commit"
    label: "Allow merge commit"
    type: checkbox
  - key: "allow_rebase_merge"
    label: "Allow rebase merge"
    type: checkbox
  - key: "allow_squash_merge"
    label: "Allow squash merge"
    type: checkbox
  - key: "gitignore_template"
    label: "Gitignore template"
  - key: "merge_commit_title"
    label: "Merge commit title"
    type: select
    options:
      - "PR_TITLE"
      - "MERGE_MESSAGE"
  - key: "merge_commit_message"
    label: "Merge commit message"
    type: select
    options:
      - "PR_BODY"
      - "PR_TITLE"
      - "BLANK"
  - key: "delete_branch_on_merge"
    label: "Delete branch on merge"
    type: checkbox
  - key: "squash_merge_commit_title"
    label: "Squash merge commit title"
    type: select
    options:
      - "PR_TITLE"
      - "COMMIT_OR_PR_TITLE"
  - key: "squash_merge_commit_message"
    label: "Squash merge commit message"
    type: select
    options:
      - "PR_BODY"
      - "COMMIT_MESSAGES"
      - "BLANK"
  - key: "use_squash_pr_title_as_default"
    label: "Use squash pr title as default"
    type: checkbox
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
