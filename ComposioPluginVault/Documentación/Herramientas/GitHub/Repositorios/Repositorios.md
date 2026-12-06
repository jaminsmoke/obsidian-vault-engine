# Repositorios

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Repositorios
- **Bloques compatibles**: `list`, `table`, `value` con `format: list`, `button`, `actions`
- **Recomendado**: `list` con `item`, `subtitle` y `link`
- **Limitaciones**: Devuelve la lista en `repositories`; `list`/`table` exigen un array en `path`. No necesita `args`, pero inline no admite filtros.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Bloques/`; aquí solo cambia la tool y sus argumentos.


Repositorios de GitHub:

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
