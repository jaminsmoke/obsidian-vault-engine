---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CHECK_RUN_ANNOTATIONS"
nombre: "Listar las anotaciones de una comprobación"
familia: "Checks y estado"
tipo: "lectura"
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
  - "Listar las anotaciones de una comprobación"
---

# Listar las anotaciones de una comprobación

Tool `GITHUB_LIST_CHECK_RUN_ANNOTATIONS` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CHECK_RUN_ANNOTATIONS`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Necesita un `check_run_id` real; con un id inexistente responde 404.

Lista las anotaciones que una comprobación dejó sobre el código.

> [!note] Respuesta verificada
> Con la comprobación `146770186372` de `obsidian-composio-tools` devuelve `details` con anotaciones reales, por ejemplo `annotation_level: "warning"` sobre el aviso de que Node.js 20 está obsoleto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_CHECK_RUN_ANNOTATIONS
label: Listar las anotaciones de una comprobación
description: Lista las anotaciones que una comprobación dejó sobre el código.
submit: Listar anotaciones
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
  - key: check_run_id
    label: "ID de la comprobación"
    type: number
    required: true
    default: 146770186372

```
