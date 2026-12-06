---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPOSITORY_VARIABLE"
nombre: "Create a repository variable"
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
  - "Crear una variable de repositorio"
---

# Crear una variable de repositorio

Tool `GITHUB_CREATE_A_REPOSITORY_VARIABLE` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPOSITORY_VARIABLE`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: La variable no está cifrada: su valor es visible para quien pueda leer las variables del repositorio. El nombre solo admite letras, números y `_`, y no puede empezar por `GITHUB_`. Falla si la variable ya existe. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_A_REPOSITORY_VARIABLE
label: Crear una variable de repositorio
submit: Ejecutar
description: Crea una variable de GitHub Actions en el repositorio.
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
  label: Nombre
  placeholder: MI_VARIABLE
  required: true
- key: value
  label: Valor
  type: textarea
  required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. La variable queda disponible para los workflows del repositorio. No guardes secretos aquí: usa `GITHUB_CREATE_OR_UPDATE_A_REPOSITORY_SECRET`. No se ejecutó durante la documentación.
