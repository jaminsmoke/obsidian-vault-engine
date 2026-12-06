---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPSERT_REPO_CUSTOM_PROPERTY_VALUES"
nombre: "Create or update repository custom property values"
familia: "Repositorios"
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
  - "Crear o actualizar propiedades personalizadas del repositorio"
---

# Crear o actualizar propiedades personalizadas del repositorio

Tool `GITHUB_UPSERT_REPO_CUSTOM_PROPERTY_VALUES` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPSERT_REPO_CUSTOM_PROPERTY_VALUES`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con la lista de propiedades en JSON
- **Limitaciones**: Las propiedades deben estar definidas antes en la organización o en el repositorio; la tool no las crea. Acepta hasta 30 valores. `properties` es una lista JSON de objetos con `property_name` y `value`; enviar `null` como valor elimina la propiedad. Requiere permisos de administración. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UPSERT_REPO_CUSTOM_PROPERTY_VALUES
label: Propiedades personalizadas del repositorio
submit: Ejecutar
description: Crea o actualiza valores de propiedades personalizadas ya definidas.
result: notice
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: properties
  label: Propiedades (JSON)
  type: textarea
  placeholder: '[{"property_name": "equipo", "value": "docs"}]'
  required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración y confirmación antes de llamar a la tool. Los nombres de propiedad deben existir previamente o la llamada falla. No se ejecutó durante la documentación.
