---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_FILE_CONTENTS"
nombre: "Create or update file contents"
familia: "Contenido y archivos"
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
  - "Crear o actualizar un archivo"
---

# Crear o actualizar un archivo

Tool `GITHUB_CREATE_OR_UPDATE_FILE_CONTENTS` · escritura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_FILE_CONTENTS`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: No se ejecutó durante la documentación: requiere permiso global y confirmación.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_FILE_CONTENTS
label: Crear o actualizar un archivo
submit: Ejecutar
description: Crea o actualiza un archivo en una rama.
result: notice
fields:
- key: path
  label: Ruta
  default: "docs/ejemplo.md"
  required: true
- key: message
  label: Mensaje del commit
  default: "docs: ejemplo"
  required: true
- key: content
  label: Contenido
  type: textarea
  required: true
- key: branch
  label: Rama
  default: "main"
- key: sha
  label: SHA del archivo para actualizar
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación: requiere permiso global y confirmación.
