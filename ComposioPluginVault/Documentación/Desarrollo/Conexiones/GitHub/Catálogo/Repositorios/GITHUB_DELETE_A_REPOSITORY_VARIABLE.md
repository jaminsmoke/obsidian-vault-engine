---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_REPOSITORY_VARIABLE"
nombre: "Delete a repository variable"
familia: "Repositorios"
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
  - "Borrar una variable de repositorio"
---

# Borrar una variable de repositorio

Tool `GITHUB_DELETE_A_REPOSITORY_VARIABLE` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_REPOSITORY_VARIABLE`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Operación destructiva: el repositorio y la variable deben existir, y el borrado no se puede deshacer. Los workflows que la usen dejarán de recibir el valor. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_DELETE_A_REPOSITORY_VARIABLE
label: Borrar una variable de repositorio
submit: Ejecutar
description: Borra una variable de GitHub Actions del repositorio.
result: notice
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: name
  label: Nombre de la variable
  placeholder: MI_VARIABLE
  required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Operación destructiva e irreversible. Revisa el nombre y usa un repositorio de prueba. No se ejecutó durante la documentación.
