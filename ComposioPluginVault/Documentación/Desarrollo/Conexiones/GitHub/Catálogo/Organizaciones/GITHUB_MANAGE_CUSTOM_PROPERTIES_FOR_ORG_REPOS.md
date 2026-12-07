---
tags:
  - composio
  - github-tool
slug: "GITHUB_MANAGE_CUSTOM_PROPERTIES_FOR_ORG_REPOS"
nombre: "Manage custom properties for org repos"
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
  - "Manage custom properties for org repos"
---

# Manage custom properties for org repos

Tool `GITHUB_MANAGE_CUSTOM_PROPERTIES_FOR_ORG_REPOS` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MANAGE_CUSTOM_PROPERTIES_FOR_ORG_REPOS`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_MANAGE_CUSTOM_PROPERTIES_FOR_ORG_REPOS
label: "Manage custom properties for org repos"
submit: Ejecutar
description: "Formulario de escritura para Manage custom properties for org repos. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "properties"
    label: "Propiedades"
    required: true
  - key: "repository_names"
    label: "Nombres de repositorios"
    type: textarea
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
