---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_BULK_DELETE_REPO_CUSTOM_PATTERNS"
nombre: "Borrar patrones personalizados del repositorio"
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
  - "Borrar patrones personalizados del repositorio"
---
# Borrar patrones personalizados del repositorio

Tool `GITHUB_SECRET_SCANNING_BULK_DELETE_REPO_CUSTOM_PATTERNS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_BULK_DELETE_REPO_CUSTOM_PATTERNS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `patterns` va en `args`. Requiere GHAS.

Elimina en bloque patrones personalizados del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_BULK_DELETE_REPO_CUSTOM_PATTERNS
label: "Borrar patrones personalizados del repositorio"
description: "Elimina en bloque patrones personalizados del repositorio."
submit: Ejecutar
result: notice
fields:
  - key: post_delete_action
    label: "Qué hacer con las alertas"
    type: select
    default: resolve_alerts
    options:
      - "delete_alerts"
      - "resolve_alerts"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
  patterns:
    - {"name":"Token interno"}
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra los patrones y, según `post_delete_action`, también sus alertas.
