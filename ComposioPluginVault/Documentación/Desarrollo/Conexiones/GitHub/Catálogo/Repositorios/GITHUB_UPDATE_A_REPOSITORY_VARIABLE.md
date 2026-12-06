---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_REPOSITORY_VARIABLE"
nombre: "Update a repository variable"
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
  - "Actualizar una variable de repositorio"
---

# Actualizar una variable de repositorio

Tool `GITHUB_UPDATE_A_REPOSITORY_VARIABLE` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_REPOSITORY_VARIABLE`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con el nombre actual y confirmación
- **Limitaciones**: `name` es el nombre **actual** de la variable. Debes enviar `value`, `new_name` o ambos. Los nombres solo admiten letras, números y `_`, y no pueden empezar por `GITHUB_`. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_UPDATE_A_REPOSITORY_VARIABLE
label: Actualizar una variable de repositorio
submit: Ejecutar
description: Cambia el valor o el nombre de una variable de GitHub Actions existente.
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
  label: Nombre actual
  placeholder: MI_VARIABLE
  required: true
- key: value
  label: Valor nuevo
  type: textarea
- key: new_name
  label: Nombre nuevo
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Cambia la variable para todos los workflows del repositorio. No se ejecutó durante la documentación.
