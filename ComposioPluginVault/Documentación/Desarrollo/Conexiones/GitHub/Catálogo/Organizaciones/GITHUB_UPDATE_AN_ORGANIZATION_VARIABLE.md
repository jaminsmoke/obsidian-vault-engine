---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_AN_ORGANIZATION_VARIABLE"
nombre: "Update an organization variable"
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
  - "Update an organization variable"
---

# Update an organization variable

Tool `GITHUB_UPDATE_AN_ORGANIZATION_VARIABLE` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_AN_ORGANIZATION_VARIABLE`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UPDATE_AN_ORGANIZATION_VARIABLE
label: "Update an organization variable"
submit: Ejecutar
description: "Formulario de escritura para Update an organization variable. Revisa los argumentos y confirma."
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
  - key: "new_name"
    label: "New name"
  - key: "visibility"
    label: "Visibilidad"
    type: select
    options:
      - "all"
      - "private"
      - "selected"
  - key: "selected_repository_ids"
    label: "IDs de repositorios seleccionados"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
