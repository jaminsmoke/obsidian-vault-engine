---
tags:
  - composio
  - ejemplos
estado: diseno
---

# 🧪 Ejemplos

Parte de [[Bloques]].

> [!success] Estado
> Estos bloques ya se renderizan con el procesador `composio`. El botón de escritura sigue desactivado hasta activar el permiso en Ajustes.

## Perfil de GitHub

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
label: GitHub
format: badge
refresh: open
ttl: 60
```

## Nombre y bio

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
template: "{{name}} — {{bio}}"
label: Perfil
refresh: open
ttl: 300
```

## Primer repositorio

```composio
type: value
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: "[0].full_name"
label: Repo principal
format: link
refresh: manual
```

## Crear issue desde la nota

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue desde esta nota
confirm: true
variant: primary
args:
  owner: jaminsmoke
  repo: freemings
  title: "{{title}}"
  body: "{{content}}"
```

## Varias acciones

```composio
type: actions
label: Acciones de GitHub
buttons:
  - label: Actualizar perfil
    tool: GITHUB_GET_THE_AUTHENTICATED_USER
    result: inline
  - label: Listar repos
    tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
    result: inline
```

## Lista de repositorios

```composio
type: list
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
label: Repositorios
item: "{{full_name}}"
subtitle: "{{description}}"
link: "{{html_url}}"
limit: 10
refresh: manual
```

## Botón de solo lectura

```composio
type: button
tool: GITHUB_GET_THE_AUTHENTICATED_USER
label: Actualizar perfil
result: inline
```

---
← [[Refresco y caché]] · [[Bloques]] · [[Valores]] →
