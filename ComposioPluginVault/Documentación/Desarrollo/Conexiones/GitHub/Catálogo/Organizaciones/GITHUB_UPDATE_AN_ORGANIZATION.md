---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_AN_ORGANIZATION"
nombre: "Update an organization"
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
  - "Update an organization"
---

# Update an organization

Tool `GITHUB_UPDATE_AN_ORGANIZATION` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_AN_ORGANIZATION`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UPDATE_AN_ORGANIZATION
label: "Update an organization"
submit: Ejecutar
description: "Formulario de escritura para Update an organization. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "blog"
    label: "Blog"
  - key: "name"
    label: "Nombre"
  - key: "email"
    label: "Email"
  - key: "company"
    label: "Company"
  - key: "location"
    label: "Location"
  - key: "description"
    label: "Description"
  - key: "billing_email"
    label: "Billing email"
  - key: "twitter_username"
    label: "Twitter username"
  - key: "has_repository_projects"
    label: "Has repository projects"
    type: checkbox
  - key: "members_can_create_pages"
    label: "Members can create pages"
    type: checkbox
  - key: "has_organization_projects"
    label: "Has organization projects"
    type: checkbox
  - key: "web_commit_signoff_required"
    label: "Web commit signoff required"
    type: checkbox
  - key: "default_repository_permission"
    label: "Default repository permission"
    type: select
    options:
      - "read"
      - "write"
      - "admin"
      - "none"
  - key: "members_can_create_public_pages"
    label: "Members can create public pages"
    type: checkbox
  - key: "members_can_create_repositories"
    label: "Members can create repositories"
    type: checkbox
  - key: "members_can_create_private_pages"
    label: "Members can create private pages"
    type: checkbox
  - key: "deploy_keys_enabled_for_repositories"
    label: "Deploy keys enabled for repositories"
    type: checkbox
  - key: "members_can_fork_private_repositories"
    label: "Members can fork private repositories"
    type: checkbox
  - key: "members_can_create_public_repositories"
    label: "Members can create public repositories"
    type: checkbox
  - key: "members_can_create_private_repositories"
    label: "Members can create private repositories"
    type: checkbox
  - key: "members_allowed_repository_creation_type"
    label: "Members allowed repository creation type"
    type: select
    options:
      - "all"
      - "private"
      - "none"
  - key: "members_can_create_internal_repositories"
    label: "Members can create internal repositories"
    type: checkbox
  - key: "secret_scanning_push_protection_custom_link"
    label: "Secret scanning push protection custom link"
  - key: "secret_scanning_enabled_for_new_repositories"
    label: "Secret scanning enabled for new repositories"
    type: checkbox
  - key: "dependency_graph_enabled_for_new_repositories"
    label: "Dependency graph enabled for new repositories"
    type: checkbox
  - key: "advanced_security_enabled_for_new_repositories"
    label: "Advanced security enabled for new repositories"
    type: checkbox
  - key: "dependabot_alerts_enabled_for_new_repositories"
    label: "Dependabot alerts enabled for new repositories"
    type: checkbox
  - key: "secret_scanning_push_protection_custom_link_enabled"
    label: "Secret scanning push protection custom link enabled"
    type: checkbox
  - key: "dependabot_security_updates_enabled_for_new_repositories"
    label: "Dependabot security updates enabled for new repositories"
    type: checkbox
  - key: "secret_scanning_push_protection_enabled_for_new_repositories"
    label: "Secret scanning push protection enabled for new repositories"
    type: checkbox
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
