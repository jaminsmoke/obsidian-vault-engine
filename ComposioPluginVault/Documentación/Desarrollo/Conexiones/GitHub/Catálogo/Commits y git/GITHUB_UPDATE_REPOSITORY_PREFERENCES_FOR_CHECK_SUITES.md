---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_REPOSITORY_PREFERENCES_FOR_CHECK_SUITES"
nombre: "Ajustar los check suites automáticos"
familia: "Commits y git"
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
  - "Ajustar los check suites automáticos"
---

# Ajustar los check suites automáticos

Tool `GITHUB_UPDATE_REPOSITORY_PREFERENCES_FOR_CHECK_SUITES` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_REPOSITORY_PREFERENCES_FOR_CHECK_SUITES`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `auto_trigger_checks` controla qué apps crean check suites en cada push; dejarlo vacío puede desactivar los checks automáticos del repositorio.

Configura qué aplicaciones crean check suites automáticamente en cada push.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_REPOSITORY_PREFERENCES_FOR_CHECK_SUITES
label: Ajustar los check suites automáticos
description: Configura qué aplicaciones crean check suites automáticamente en cada push.
submit: Guardar preferencia
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: auto_trigger_checks
    label: "Apps con checks automáticos"
```

> [!warning] Escritura
> Cambia qué comprobaciones se ejecutan en cada push. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
