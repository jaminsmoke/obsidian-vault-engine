---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORIES_FOR_A_USER"
nombre: "Repositorios de un usuario"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Repos de usuario"
---
# Repositorios de un usuario

Tool `GITHUB_LIST_REPOSITORIES_FOR_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORIES_FOR_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 15 repositorios; el primero es `jaminsmoke/aula-kanban` (TypeScript, público, 0 estrellas).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Repositorios del usuario bajo la clave `repositories`, con lenguaje, visibilidad y estrellas.

```composio
type: table
tool: GITHUB_LIST_REPOSITORIES_FOR_A_USER
label: "Repositorios"
path: "repositories"
limit: 15
link: "{{html_url}}"
refresh: open
args:
  username: "jaminsmoke"
columns:
- path: "full_name"
  label: "Repositorio"
  link: true
- path: "private"
  label: "Privado"
  format: boolean
- path: "language"
  label: "Lenguaje"
- path: "stargazers_count"
  label: "Estrellas"
  format: number
- path: "updated_at"
  label: "Actualizado"
  format: date
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_REPOSITORIES_FOR_A_USER
label: "Repositorios en lista"
path: "repositories"
limit: 15
item: "{{full_name}}"
subtitle: "{{language}} · ⭐ {{stargazers_count}}"
link: "{{html_url}}"
refresh: open
args:
  username: "jaminsmoke"
```
