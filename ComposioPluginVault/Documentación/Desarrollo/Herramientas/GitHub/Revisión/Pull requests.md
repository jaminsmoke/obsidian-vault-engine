# Pull requests

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PULL_REQUESTS`
- **Familia**: Revisión
- **Bloques compatibles**: `table`, `list`, `button`, `actions`
- **Recomendado**: `table` con enlace en el título
- **Limitaciones**: Necesita `owner`/`repo` en `args`. `state: all` trae abiertos y cerrados; la lista va en `pull_requests`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


Pull requests de `jaminsmoke/Freemings`:

```composio
type: table
tool: GITHUB_LIST_PULL_REQUESTS
path: pull_requests
label: Pull requests
link: "{{html_url}}"
limit: 10
empty: Sin pull requests.
refresh: manual
columns:
  - label: "#"
    path: number
  - label: Título
    path: title
    link: true
  - label: Estado
    path: state
  - label: Autor
    path: user.login
  - label: Creado
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  state: all
  per_page: 10
```

Para comentar en un PR, usa [[Comentario]].
