---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_UPDATE_REPO_CUSTOM_PATTERN"
nombre: "Editar patrón personalizado del repositorio"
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
  - "Editar patrón personalizado del repositorio"
---
# Editar patrón personalizado del repositorio

Tool `GITHUB_SECRET_SCANNING_UPDATE_REPO_CUSTOM_PATTERN` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_UPDATE_REPO_CUSTOM_PATTERN`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere GHAS y un `pattern_id` real; la versión viaja como texto.

Actualiza un patrón personalizado de secret scanning del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_UPDATE_REPO_CUSTOM_PATTERN
label: "Editar patrón personalizado del repositorio"
description: "Actualiza un patrón personalizado de secret scanning del repositorio."
submit: Ejecutar
result: notice
fields:
  - key: pattern_id
    label: "Id del patrón"
    required: true
    placeholder: "123"
  - key: custom_pattern_version
    label: "Versión"
    required: true
    placeholder: "1.0.0"
  - key: pattern
    label: "Expresión"
    placeholder: "int_[a-z0-9]{32}"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
  must_match: []
  must_not_match: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
