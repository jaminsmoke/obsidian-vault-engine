---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY"
nombre: "Get a repository"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - fields
  - list
  - button
bloque_compatible:
  - value
  - fields
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
aliases:
  - "Repositorio"
---

# Repositorio

Tool `GITHUB_GET_A_REPOSITORY` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY · GITHUB_LIST_REPOSITORY_ISSUES · GITHUB_CREATE_AN_ISSUE`
- **Familia**: Repositorios
- **Bloques compatibles**: `fields`, `value`, `list`, `table`, `button`, `form`, `actions`
- **Recomendado**: `fields` para el resumen, `list` para issues y `button`/`form` para crear
- **Limitaciones**: `owner` y `repo` van en `args`; en inline se escriben como `args.owner=` y `args.repo=`. `GITHUB_CREATE_AN_ISSUE` es escritura: permiso global y confirmación.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


> [!summary] Ficha de `jaminsmoke/Freemings`
> Cambia `owner` y `repo` en los `args` para apuntar a otro repositorio.

## Resumen

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
label: Repositorio
refresh: open
ttl: 120
props:
  - path: full_name
    label: Nombre
    format: link
    hrefPath: html_url
  - path: description
    label: Descripción
  - path: stargazers_count
    label: Estrellas
    format: number
  - path: open_issues_count
    label: Issues abiertos
    format: number
  - path: forks_count
    label: Forks
    format: number
  - path: default_branch
    label: Rama por defecto
  - path: visibility
    label: Visibilidad
  - path: pushed_at
    label: Último push
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
```

## Lista de issues

```composio
type: list
tool: GITHUB_LIST_REPOSITORY_ISSUES
path: issues
label: Issues
item: "#{{number}} {{title}}"
subtitle: "{{state}} · {{user.login}}"
link: "{{html_url}}"
limit: 5
refresh: manual
empty: Sin issues abiertos.
args:
  owner: jaminsmoke
  repo: Freemings
  state: open
  per_page: 5
```

## Escritura

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue desde esta nota
confirm: true
variant: primary
args:
  owner: jaminsmoke
  repo: Freemings
  title: "{{title}}"
  body: "{{content}}"
```

> [!note] Permiso
> El botón está desactivado hasta activar **Permitir acciones de escritura** en Ajustes → Composio Tools. Al pulsarlo, pide confirmación antes de crear el issue.

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_A_REPOSITORY
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: Freemings
  required: true
```
