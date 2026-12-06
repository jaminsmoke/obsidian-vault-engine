# Commits

Parte de [[GitHub]].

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
