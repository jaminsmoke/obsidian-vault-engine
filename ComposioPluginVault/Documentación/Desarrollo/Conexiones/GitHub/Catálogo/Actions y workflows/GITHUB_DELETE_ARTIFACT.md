---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ARTIFACT"
nombre: "Borrar un artefacto"
familia: "Actions y workflows"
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
  - "Borrar un artefacto"
---

# Borrar un artefacto

Tool `GITHUB_DELETE_ARTIFACT` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ARTIFACT`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `artifact_id` es el id numérico del artefacto, no su nombre; se obtiene de la lista de artefactos de un run. Devuelve 204 y libera cuota de almacenamiento.

Elimina un artefacto de Actions de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ARTIFACT
label: Borrar un artefacto
description: Elimina un artefacto de Actions de un repositorio.
submit: Borrar artefacto
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: artifact_id
    label: "ID del artefacto"
    type: number
    required: true
    default: "123456789"
```

> [!danger] Escritura destructiva
> El artefacto y su contenido desaparecen; no se puede descargar después. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
