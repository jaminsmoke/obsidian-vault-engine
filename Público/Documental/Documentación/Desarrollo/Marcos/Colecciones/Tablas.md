---
tags:
  - composio
  - bloques
---

# Tablas

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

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
- `pages`: número máximo de páginas a acumular; `1` desactiva la paginación y el límite es 20.
- `pageParam`: nombre del argumento de página; por defecto `page`.
- `pageSize`: filas visibles por página; por defecto 10 cuando `pages` > 1. Si es `0`, se muestra todo de una vez.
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

## Con paginación

`pages` acumula varias páginas antes de aplicar `limit`. Usa el mismo `per_page` que la tool; la consulta se detiene en la primera página incompleta y el estado indica cuántas páginas se cargaron.

La tabla muestra una página cada vez con los botones **Anterior** y **Siguiente**. `pageSize` decide cuántas filas se ven; por defecto 10. Los botones solo mueven las filas ya cargadas, sin volver a consultar la API.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_TAGS
path: tags
label: Tags del repositorio
pages: 10
pageSize: 5
limit: 100
empty: Sin tags.
refresh: manual
columns:
  - label: Etiqueta
    path: name
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 100
```

Cada página se cachea por `tool + args`; si falla una página posterior se conservan las filas ya cargadas. Los controles aparecen solo en `table`, no en `list`.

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

← [[Listas]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Botones]] →
