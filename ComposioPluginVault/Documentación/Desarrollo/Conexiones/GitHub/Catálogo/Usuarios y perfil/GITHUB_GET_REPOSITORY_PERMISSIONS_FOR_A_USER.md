---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_PERMISSIONS_FOR_A_USER"
nombre: "Permisos en un repositorio"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Permisos de repo"
---
# Permisos en un repositorio

Tool `GITHUB_GET_REPOSITORY_PERMISSIONS_FOR_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_PERMISSIONS_FOR_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `jaminsmoke` en `obsidian-composio-tools`: `permission: admin`, `role_name: admin`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Comprueba el permiso efectivo de un usuario en un repositorio concreto.

```composio
type: value
tool: GITHUB_GET_REPOSITORY_PERMISSIONS_FOR_A_USER
label: "Permiso"
path: "permission"
format: text
refresh: manual
args:
  owner: "jaminsmoke"
  repo: "obsidian-composio-tools"
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: fields
tool: GITHUB_GET_REPOSITORY_PERMISSIONS_FOR_A_USER
label: "Detalle del permiso"
refresh: manual
args:
  owner: "jaminsmoke"
  repo: "obsidian-composio-tools"
  username: "jaminsmoke"
props:
- path: "user.login"
  label: "Usuario"
- path: "permission"
  label: "Permiso"
- path: "role_name"
  label: "Rol"
```
