---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_AN_ORGANIZATION_SECRET"
nombre: "Create or update an organization secret"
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
  - "Create or update an organization secret"
---

# Create or update an organization secret

Tool `GITHUB_CREATE_OR_UPDATE_AN_ORGANIZATION_SECRET` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_AN_ORGANIZATION_SECRET`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_AN_ORGANIZATION_SECRET
label: "Create or update an organization secret"
submit: Ejecutar
description: "Formulario de escritura para Create or update an organization secret. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "key_id"
    label: "ID de la clave"
    required: true
  - key: "visibility"
    label: "Visibilidad"
    type: select
    options:
      - "all"
      - "private"
      - "selected"
    required: true
  - key: "secret_name"
    label: "Nombre del secreto"
    required: true
  - key: "encrypted_value"
    label: "Valor cifrado"
    required: true
  - key: "selected_repository_ids"
    label: "IDs de repositorios seleccionados"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. No escribas secretos reales en la nota; el formulario los envía a GitHub.
