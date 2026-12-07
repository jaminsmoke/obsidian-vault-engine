---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_UPDATE_ORG_SECRET_WITH_LIB_SODIUM"
nombre: "Create or Update Organization Secret with LibSodium"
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
  - "Create or Update Organization Secret with LibSodium"
---

# Create or Update Organization Secret with LibSodium

Tool `GITHUB_CREATE_UPDATE_ORG_SECRET_WITH_LIB_SODIUM` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_UPDATE_ORG_SECRET_WITH_LIB_SODIUM`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_UPDATE_ORG_SECRET_WITH_LIB_SODIUM
label: "Create or Update Organization Secret with LibSodium"
submit: Ejecutar
description: "Formulario de escritura para Create or Update Organization Secret with LibSodium. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "key_id"
    label: "ID de la clave"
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
  - key: "selected_repository_ids"
    label: "IDs de repositorios seleccionados"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. No escribas secretos reales en la nota; el formulario los envía a GitHub.
