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
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```

## Columnas

- `path`: ruta dentro de cada elemento (`user.login`).
- `label`: cabecera; si falta se usa `path`.
- `format`: `text`, `number`, `date`, `short` (7 caracteres, para SHA) o `line` (primera línea).
- `link`: si es `true`, la celda enlaza con la plantilla `link` del bloque.

## Campos

- `link`: plantilla de URL por fila, por ejemplo `"{{html_url}}"`.
- Comparte `path`, `limit`, `empty`, `refresh`, `ttl` y `args` con `list`.

Ejemplos reales: [[Pull requests]], [[Commits]] y [[Releases]].

---
← [[Listas]] · [[Bloques]] · [[Botones]] →
