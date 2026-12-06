---
tags:
  - composio
  - bloques
---

# Formularios

Parte de [[Bloques]].

> [!summary] Campos + botón
> Ejecuta una tool con argumentos que se escriben en la propia nota.

```composio
type: form
tool: GITHUB_SEARCH_REPOSITORIES
label: Buscar repos
submit: Buscar
fields:
  - key: q
    label: Consulta
    placeholder: obsidian
    required: true
args:
  per_page: 3
```

## Campos

- `key`: nombre del argumento (obligatorio).
- `label`: etiqueta del campo.
- `type`: `text`, `textarea`, `number`, `select` o `checkbox`.
- `options`: valores del `select`.
- `default`, `placeholder`, `required`.

## Bloque

- `submit`: texto del botón.
- `args`: valores fijos; lo que se escribe en el formulario tiene prioridad.
- En tools de escritura pide confirmación, igual que `button`.

---
← [[Acciones]] · [[Bloques]] · [[Variables]] →
