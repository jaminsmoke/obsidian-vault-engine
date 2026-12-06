---
tags:
  - composio
  - bloques
---

# Acciones

Parte de [[Bloques]].

> [!summary] Varios botones en una fila
> Para paneles: agrupa acciones relacionadas y comparte el área de resultado.

```composio
type: actions
label: Acciones de GitHub
buttons:
  - label: Actualizar perfil
    tool: GITHUB_GET_THE_AUTHENTICATED_USER
    result: inline
  - label: Listar repos
    tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
    result: inline
```

## Campos

- `label`: título del bloque.
- `description`: texto opcional bajo el título.
- `buttons`: lista de botones con los mismos campos que `button`.

Cada botón resuelve sus propios `args` y comparte el `<pre>` de resultado. Las acciones de escritura siguen el mismo control de permiso y confirmación.

---
← [[Botones]] · [[Bloques]] · [[Formularios]] →
