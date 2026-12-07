---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_CREATE_ORG_RULESET"
nombre: "Create an organization repository ruleset"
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
  - "Create an organization repository ruleset"
---

# Create an organization repository ruleset

Tool `GITHUB_REPOS_CREATE_ORG_RULESET` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_CREATE_ORG_RULESET`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_REPOS_CREATE_ORG_RULESET
label: "Create an organization repository ruleset"
submit: Ejecutar
description: "Formulario de escritura para Create an organization repository ruleset. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "name"
    label: "Nombre"
    required: true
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
  - key: "enforcement"
    label: "Aplicación"
    type: select
    options:
      - "disabled"
      - "active"
      - "evaluate"
    required: true
  - key: "bypass_actors"
    label: "Bypass actors"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
