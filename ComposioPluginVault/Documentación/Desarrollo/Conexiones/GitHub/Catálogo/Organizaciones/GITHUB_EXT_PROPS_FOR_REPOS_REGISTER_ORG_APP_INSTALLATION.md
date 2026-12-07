---
tags:
  - composio
  - github-tool
slug: "GITHUB_EXT_PROPS_FOR_REPOS_REGISTER_ORG_APP_INSTALLATION"
nombre: "Register an app installation for external custom properties"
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
  - "Register an app installation for external custom properties"
---

# Register an app installation for external custom properties

Tool `GITHUB_EXT_PROPS_FOR_REPOS_REGISTER_ORG_APP_INSTALLATION` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_EXT_PROPS_FOR_REPOS_REGISTER_ORG_APP_INSTALLATION`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_EXT_PROPS_FOR_REPOS_REGISTER_ORG_APP_INSTALLATION
label: "Register an app installation for external custom properties"
submit: Ejecutar
description: "Formulario de escritura para Register an app installation for external custom properties. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "display_name"
    label: "Nombre visible"
    required: true
  - key: "installation_id"
    label: "ID de la instalación"
    type: number
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación.
