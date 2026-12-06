---
tags:
  - composio
  - bloques
---

# Listas

Parte de [[Bloques]].

> [!summary] Un array con plantilla por elemento
> Lista repositorios, issues, correos o cualquier array que devuelva una tool.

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

## Campos

- `path`: ruta al array dentro de `result.data`.
- `item`: plantilla del título de cada elemento.
- `subtitle`: plantilla de la segunda línea.
- `link`: plantilla de la URL de cada elemento.
- `limit`: máximo de elementos, hasta 200.
- `empty`: texto si la lista viene vacía.

Solo admite tools de lectura. Comparte caché y refresco con `value`.

---
← [[Campos]] · [[Bloques]] · [[Tablas]] →
