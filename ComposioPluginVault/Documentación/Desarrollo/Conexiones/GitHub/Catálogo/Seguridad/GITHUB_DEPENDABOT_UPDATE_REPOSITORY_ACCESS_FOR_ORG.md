---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDABOT_UPDATE_REPOSITORY_ACCESS_FOR_ORG"
nombre: "Acceso de Dependabot por repositorio"
familia: "Seguridad"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Acceso de Dependabot por repositorio"
---
# Acceso de Dependabot por repositorio

Tool `GITHUB_DEPENDABOT_UPDATE_REPOSITORY_ACCESS_FOR_ORG` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDABOT_UPDATE_REPOSITORY_ACCESS_FOR_ORG`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `repository_ids_to_add` y `repository_ids_to_remove` son listas de ids y van en `args`. Requiere administración de la organización.

Añade o quita repositorios concretos de la lista de acceso de Dependabot.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DEPENDABOT_UPDATE_REPOSITORY_ACCESS_FOR_ORG
label: "Acceso de Dependabot por repositorio"
description: "Añade o quita repositorios concretos de la lista de acceso de Dependabot."
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
args:
  repository_ids_to_add:
    - 101
  repository_ids_to_remove: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
