# Pull requests

Parte de [[GitHub]].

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

