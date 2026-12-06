---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_FILE"
nombre: "Delete a file"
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
  - "Borrar un archivo"
---

# Borrar un archivo

Tool `GITHUB_DELETE_A_FILE` · escritura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_FILE`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_DELETE_A_FILE
label: Borrar un archivo
submit: Ejecutar
description: Borra un archivo de una rama.
result: notice
fields:
- key: path
  label: Ruta
  default: "docs/ejemplo.md"
  required: true
- key: message
  label: Mensaje del commit
  default: "docs: borrar ejemplo"
  required: true
- key: sha
  label: SHA del archivo
  required: true
- key: branch
  label: Rama
  default: "main"
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.
