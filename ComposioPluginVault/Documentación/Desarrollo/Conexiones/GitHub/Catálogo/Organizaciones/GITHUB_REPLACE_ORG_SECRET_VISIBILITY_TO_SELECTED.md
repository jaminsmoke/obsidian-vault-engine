---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPLACE_ORG_SECRET_VISIBILITY_TO_SELECTED"
nombre: "Replace org secret visibility to selected"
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
  - "Replace org secret visibility to selected"
---

# Replace org secret visibility to selected

Tool `GITHUB_REPLACE_ORG_SECRET_VISIBILITY_TO_SELECTED` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPLACE_ORG_SECRET_VISIBILITY_TO_SELECTED`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_REPLACE_ORG_SECRET_VISIBILITY_TO_SELECTED
label: "Replace org secret visibility to selected"
submit: Ejecutar
description: "Formulario de escritura para Replace org secret visibility to selected. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "secret_name"
    label: "Nombre del secreto"
    required: true
  - key: "selected_repository_ids"
    label: "IDs de repositorios seleccionados"
    type: textarea
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. No escribas secretos reales en la nota; el formulario los envía a GitHub.
