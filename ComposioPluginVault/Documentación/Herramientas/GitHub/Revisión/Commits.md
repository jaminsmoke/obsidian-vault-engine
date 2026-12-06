# Commits

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_COMMITS`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `button`, `actions`
- **Recomendado**: `table` con `format: short` y `format: line`
- **Limitaciones**: Necesita `owner`/`repo` en `args`. La lista va en `commits`; sin array, `list`/`table` dan error.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Bloques/`; aquí solo cambia la tool y sus argumentos.


Últimos commits de `jaminsmoke/Freemings`:

```composio
type: table
tool: GITHUB_LIST_COMMITS
path: commits
label: Commits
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
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```
