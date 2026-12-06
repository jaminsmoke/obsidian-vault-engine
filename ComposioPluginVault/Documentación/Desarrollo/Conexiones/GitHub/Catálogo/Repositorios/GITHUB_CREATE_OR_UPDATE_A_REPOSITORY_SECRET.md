---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_A_REPOSITORY_SECRET"
nombre: "Create or update a repository secret"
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
  - "Crear o actualizar un secreto de repositorio"
---

# Crear o actualizar un secreto de repositorio

Tool `GITHUB_CREATE_OR_UPDATE_A_REPOSITORY_SECRET` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_A_REPOSITORY_SECRET`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: El valor debe llegar ya cifrado con la clave pública del repositorio (LibSodium), junto con `key_id`; el formulario no cifra nada. Si no envías `encrypted_value`, la tool crea el secreto sin valor. El nombre no puede empezar por `GITHUB_`. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_A_REPOSITORY_SECRET
label: Crear o actualizar un secreto de repositorio
submit: Ejecutar
description: Crea o actualiza un secreto de GitHub Actions en el repositorio.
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
- key: secret_name
  label: Nombre del secreto
  placeholder: MI_SECRETO
  required: true
- key: key_id
  label: ID de la clave pública
- key: encrypted_value
  label: Valor cifrado (base64)
  type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No escribas secretos en claro en la nota: `encrypted_value` debe ir cifrado con la clave pública del repositorio (`GITHUB_GET_A_REPOSITORY_PUBLIC_KEY`). No se ejecutó durante la documentación.
