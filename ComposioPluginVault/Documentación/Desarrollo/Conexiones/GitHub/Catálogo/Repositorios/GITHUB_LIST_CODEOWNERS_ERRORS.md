---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODEOWNERS_ERRORS"
nombre: "Listar los errores del CODEOWNERS"
familia: "Repositorios"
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
  - "Listar los errores del CODEOWNERS"
---

# Listar los errores del CODEOWNERS

Tool `GITHUB_LIST_CODEOWNERS_ERRORS` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODEOWNERS_ERRORS`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Si el repositorio no tiene CODEOWNERS la API responde 404; con el archivo presente y correcto devuelve una lista vacía.

Devuelve los errores de sintaxis o de propietarios del archivo CODEOWNERS.

> [!note] Respuesta verificada
> Con un `.github/CODEOWNERS` válido devuelve `{ "errors": [] }`: el archivo no tiene errores.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_CODEOWNERS_ERRORS
label: Listar los errores del CODEOWNERS
description: Devuelve los errores de sintaxis o de propietarios del archivo CODEOWNERS.
submit: Listar errores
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

```
