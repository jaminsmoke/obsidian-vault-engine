---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_AN_ORGANIZATION_VARIABLE"
nombre: "Create an organization variable"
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
  - "Create an organization variable"
---

# Create an organization variable

Tool `GITHUB_CREATE_AN_ORGANIZATION_VARIABLE` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_AN_ORGANIZATION_VARIABLE`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_AN_ORGANIZATION_VARIABLE
label: "Create an organization variable"
submit: Ejecutar
description: "Formulario de escritura para Create an organization variable. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "name"
    label: "Nombre"
    required: true
  - key: "value"
    label: "Valor"
    required: true
  - key: "visibility"
    label: "Visibilidad"
    type: select
    options:
      - "all"
      - "private"
      - "selected"
    required: true
  - key: "selected_repository_ids"
    label: "IDs de repositorios seleccionados"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
