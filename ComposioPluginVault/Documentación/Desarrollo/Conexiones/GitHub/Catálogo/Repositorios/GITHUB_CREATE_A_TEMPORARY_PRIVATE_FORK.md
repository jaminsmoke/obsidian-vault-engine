---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_TEMPORARY_PRIVATE_FORK"
nombre: "Create a temporary private fork"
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
  - "Crear un fork privado temporal"
---

# Crear un fork privado temporal

Tool `GITHUB_CREATE_A_TEMPORARY_PRIVATE_FORK` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_TEMPORARY_PRIVATE_FORK`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Solo sirve para advisories de seguridad (`ghsa_id`) asociados a ese repositorio y requiere permisos de administración de seguridad. El fork puede tardar hasta 5 minutos en estar accesible. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_A_TEMPORARY_PRIVATE_FORK
label: Crear un fork privado temporal
submit: Ejecutar
description: Crea un fork privado temporal vinculado a un advisory de seguridad del repositorio.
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
- key: ghsa_id
  label: ID del advisory (GHSA)
  placeholder: GHSA-rfv9-x7w6-39px
  required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de seguridad sobre el repositorio y confirmación antes de llamar a la tool. El `ghsa_id` debe pertenecer a ese repositorio o la llamada falla. No se ejecutó durante la documentación.
