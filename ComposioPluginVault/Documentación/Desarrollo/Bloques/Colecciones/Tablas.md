---
tags:
  - composio
  - bloques
---

# Tablas

Parte de [[Bloques]].

> [!summary] Un array en columnas
> Como `list`, pero cada elemento se pinta en una tabla con las columnas que definas.

```composio
type: table
tool: GITHUB_LIST_PULL_REQUESTS
path: pull_requests
label: Pull requests
link: "{{html_url}}"
limit: 10
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Creado
    path: created_at
    format: relative
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```

## Columnas

- `path`: ruta dentro de cada elemento (`user.login`).
- `label`: cabecera; si falta se usa `path`.
- `format`: `text`, `number`, `date`, `relative`, `short` (7 caracteres, para SHA) o `line` (primera línea).
- `link`: si es `true`, la celda enlaza con la plantilla `link` del bloque.

`relative` muestra «hace 2 días», «ayer», «anteayer» o «dentro de 3 horas» según la fecha local.

## Campos

- `link`: plantilla de URL por fila, por ejemplo `"{{html_url}}"`. Hace falta para que `columns.link` funcione.
- `limit`: máximo de filas; por defecto 50, hasta 200.
- `empty`: texto si no hay filas; por defecto «Sin resultados.».
- `args`: argumentos de la tool; las cadenas resuelven variables.

Comparte `path`, `limit`, `empty`, `refresh`, `ttl`, `id` y `args` con [[Listas]] y [[Gráficos]].

## Commits con args

```composio
type: table
tool: GITHUB_LIST_COMMITS
path: commits
label: Últimos commits
link: "{{html_url}}"
limit: 10
empty: Sin commits.
refresh: manual
columns:
  - label: SHA
    path: sha
    format: short
    link: true
  - label: Mensaje
    path: commit.message
    format: line
  - label: Autor
    path: author.login
  - label: Fecha
    path: commit.author.date
    format: relative
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```

## Sin enlaces

Si omites `link` y `columns.link`, la tabla se pinta solo con texto. Aquí `protected` se traduce con `format: boolean`.

```composio
type: table
tool: GITHUB_LIST_BRANCHES
path: branches
label: Ramas
limit: 20
empty: Sin ramas.
refresh: manual
columns:
  - label: Rama
    path: name
  - label: SHA
    path: commit.sha
    format: short
  - label: Protegida
    path: protected
    format: boolean
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 20
```

Ejemplos reales: [[GITHUB_LIST_PULL_REQUESTS|Pull requests]], [[GITHUB_LIST_COMMITS|Commits]] y [[GITHUB_LIST_RELEASES|Releases]].

---

← [[Listas]] · [[Bloques]] · [[Botones]] →
