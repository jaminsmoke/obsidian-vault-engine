# Releases

Parte de [[GitHub]].

Releases de `jaminsmoke/Freemings`:

```composio
type: table
tool: GITHUB_LIST_RELEASES
path: details
label: Releases
link: "{{html_url}}"
limit: 10
empty: Sin releases.
refresh: manual
columns:
  - label: Etiqueta
    path: tag_name
    link: true
  - label: Nombre
    path: name
  - label: Borrador
    path: draft
  - label: Publicada
    path: published_at
    format: date
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 10
```
