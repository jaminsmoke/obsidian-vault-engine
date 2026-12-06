---
tags:
  - composio
  - github-tool
slug: "GITHUB_TRANSFER_A_REPOSITORY"
nombre: "Transfer a repository"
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
  - "Transferir un repositorio"
---

# Transferir un repositorio

Tool `GITHUB_TRANSFER_A_REPOSITORY` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_TRANSFER_A_REPOSITORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_TRANSFER_A_REPOSITORY
label: Transferir un repositorio
submit: Ejecutar
description: Transfiere el repositorio a otro propietario.
result: notice
fields:
- key: new_owner
  label: Nuevo propietario
  default: "nuevo-propietario"
  required: true
- key: new_name
  label: Nuevo nombre
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Operación destructiva. Revisa los argumentos y usa un repositorio de prueba. No se ejecutó durante la documentación.
