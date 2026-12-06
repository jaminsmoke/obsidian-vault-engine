---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEARCH_USERS"
nombre: "Search users"
familia: "Búsqueda"
tipo: "lectura"
estado: "completado"
---

# Search users

Tool `GITHUB_SEARCH_USERS` · lectura · Búsqueda.

## Ficha

- **Bloques compatibles**: `list`, `table`, `value`, `form`
- **Recomendado**: `list` con enlace al perfil y el tipo de cuenta como subtítulo
- **Limitaciones**: `q` es obligatorio. Los resultados van en `items`; `sort` admite `followers`, `repositories` o `joined`.

## Búsqueda fija

```composio
type: list
tool: GITHUB_SEARCH_USERS
path: items
label: Usuarios
item: "{{login}}"
subtitle: "{{type}}"
link: "{{html_url}}"
limit: 10
empty: Sin usuarios.
refresh: manual
args:
  q: jaminsmoke
  sort: followers
  per_page: 10
```
