---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_BULK_CREATE_REPO_CUSTOM_PATTERNS"
nombre: "Crear patrones personalizados del repositorio"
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
  - "Crear patrones personalizados del repositorio"
---
# Crear patrones personalizados del repositorio

Tool `GITHUB_SECRET_SCANNING_BULK_CREATE_REPO_CUSTOM_PATTERNS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_BULK_CREATE_REPO_CUSTOM_PATTERNS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `patterns` va en `args`. Requiere GHAS, que no está activo en ningún repositorio disponible.

Crea en bloque patrones personalizados de secret scanning en el repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_BULK_CREATE_REPO_CUSTOM_PATTERNS
label: "Crear patrones personalizados del repositorio"
description: "Crea en bloque patrones personalizados de secret scanning en el repositorio."
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: jaminsmoke
  - key: repo
    label: "Repositorio"
    required: true
    default: hibernation-harness
args:
  patterns:
    - {"name":"Token interno","pattern":"int_[a-z0-9]{32}","start_delimiter":"","end_delimiter":""}
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
