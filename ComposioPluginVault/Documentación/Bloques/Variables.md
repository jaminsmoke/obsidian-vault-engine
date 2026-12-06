---
tags:
  - composio
  - bloques
---

# Variables

Parte de [[Bloques]].

> [!summary] Datos de la nota en el momento de ejecutar
> Las variables se resuelven al refrescar un valor o al pulsar un botón.

## Disponibles

- `{{title}}` — nombre de la nota.
- `{{file}}` — nombre con extensión.
- `{{path}}` — ruta dentro de la bóveda.
- `{{content}}` — nota completa.
- `{{body}}` — nota sin frontmatter.
- `{{selection}}` — texto seleccionado.
- `{{date}}` — fecha local.
- `{{time}}` — hora local.
- `{{datetime}}` — fecha y hora.
- `{{frontmatter.clave}}` — propiedad del frontmatter.
- `{{value:id}}` — valor guardado por un bloque con `id`.

## Ejemplo

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue con esta nota
confirm: true
args:
  owner: jaminsmoke
  repo: freemings
  title: "{{title}}"
  body: "{{content}}"
```

`{{content}}` puede ser muy largo. Para un issue, suele ser suficiente.

---
← [[Formularios]] · [[Bloques]] · [[Refresco y caché]] →
