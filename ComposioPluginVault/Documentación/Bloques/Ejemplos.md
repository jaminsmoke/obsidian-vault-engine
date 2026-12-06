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

## Botón que inserta y avisa

El resultado se inserta en la nota, se muestra un aviso y queda disponible para otros bloques con `{{value:issue}}`.

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue con inserción
result: notice
successMessage: Issue creado.
id: issue
insert: end
args:
  owner: jaminsmoke
  repo: freemings
  title: "{{title}}"
```

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
label: Tras insertar
template: "Último resultado: {{value:issue}}"
refresh: manual
```

## Campos de un repositorio

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
label: Repositorio
refresh: manual
args:
  owner: jaminsmoke
  repo: freemings
props:
  - path: full_name
    label: Nombre
  - path: stargazers_count
    label: Estrellas
    format: number
    decimals: 0
  - path: description
    label: Descripción
```

## Tabla de repositorios

```composio
type: table
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
label: Repositorios
columns:
  - path: full_name
    label: Nombre
  - path: stargazers_count
    label: Estrellas
    format: number
    decimals: 0
  - path: fork
    label: Fork
    format: boolean
link: "{{html_url}}"
limit: 20
refresh: manual
```

## Formulario con valores por defecto

```composio
type: form
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue
description: Título y cuerpo desde la nota.
result: notice
successMessage: Issue creado.
insert: end
fields:
  - key: owner
    label: Propietario
    default: jaminsmoke
    required: true
  - key: repo
    label: Repositorio
    default: freemings
  - key: title
    label: Título
    placeholder: Qué quieres resolver
    required: true
  - key: body
    label: Cuerpo
    type: textarea
```

## Nuevas variables desde la nota

Los argumentos pueden usar el título, el contenido, la selección y el frontmatter de la nota actual.

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue desde variables de nota
result: notice
args:
  owner: jaminsmoke
  repo: freemings
  title: "{{title}} — {{frontmatter.etiqueta}}"
  body: "{{selection}}"
```

## Formatos de valor

```composio
type: value
tool: GITHUB_GET_A_REPOSITORY
path: stargazers_count
label: Estrellas
format: number
decimals: 0
refresh: manual
args:
  owner: jaminsmoke
  repo: freemings
```

```composio
type: value
tool: GITHUB_GET_A_REPOSITORY
path: created_at
label: Creado
format: date
refresh: manual
args:
  owner: jaminsmoke
  repo: freemings
```

```composio
type: value
tool: GITHUB_GET_A_REPOSITORY
path: fork
label: Es fork
format: boolean
refresh: manual
args:
  owner: jaminsmoke
  repo: freemings
```

```composio
type: value
tool: GITHUB_GET_A_REPOSITORY
path: permissions
label: Permisos
format: json
refresh: manual
args:
  owner: jaminsmoke
  repo: freemings
```

```composio
type: value
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
label: Nombres
format: list
item: "{{full_name}}"
refresh: manual
```

## Avatar en una frase

```markdown
Conectado como `composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=avatar_url format=image width=24 height=24` JaminSmoke.
```

---
← [[Refresco y caché]] · [[Bloques]] · [[Valores]] →
