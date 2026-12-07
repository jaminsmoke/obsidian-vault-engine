---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_UPDATE_ORG_RULESET"
nombre: "Update an organization repository ruleset"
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
  - "Update an organization repository ruleset"
---

# Update an organization repository ruleset

Tool `GITHUB_REPOS_UPDATE_ORG_RULESET` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_UPDATE_ORG_RULESET`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_REPOS_UPDATE_ORG_RULESET
label: "Update an organization repository ruleset"
submit: Ejecutar
description: "Formulario de escritura para Update an organization repository ruleset. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "name"
    label: "Nombre"
  - key: "rules"
    label: "Rules"
    type: textarea
  - key: "target"
    label: "Target"
    type: select
    options:
      - "branch"
      - "tag"
      - "push"
      - "repository"
  - key: "conditions"
    label: "Conditions"
  - key: "ruleset_id"
    label: "ID del ruleset"
    required: true
  - key: "enforcement"
    label: "Aplicación"
    type: select
    options:
      - "disabled"
      - "active"
      - "evaluate"
  - key: "bypass_actors"
    label: "Bypass actors"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
