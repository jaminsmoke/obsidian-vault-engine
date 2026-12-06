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
description: Busca repositorios por texto.
submit: Buscar
fields:
  - key: q
    label: Consulta
    placeholder: obsidian
    required: true
  - key: sort
    label: Ordenar por
    type: select
    options:
      - stars
      - forks
      - updated
    default: stars
  - key: per_page
    label: Resultados
    type: number
    default: 5
args:
  per_page: 3
```

## Campos

- `key`: nombre del argumento (obligatorio).
- `label`: etiqueta del campo.
- `type`: `text`, `textarea`, `number`, `date`, `select` o `checkbox`.
- `options`: valores del `select`.
- `default`: valor inicial; en `checkbox` se compara con `true`.
- `placeholder`, `required`.

`textarea` ocupa varias líneas; `number` convierte el valor a número; `date` usa el selector de fecha nativo; `checkbox` envía `true`/`false`; `select` añade una opción vacía al principio. Si un campo `required` queda vacío, el formulario muestra el error y no ejecuta.

## Bloque

- `label`: título del bloque y de la confirmación.
- `description`: texto bajo el título.
- `submit`: texto del botón; por defecto «Ejecutar».
- `args`: valores fijos; lo que se escribe en el formulario tiene prioridad.
- `result`: `inline`, `notice` o `both`.
- `successMessage`: aviso personalizado.
- `insert`: `cursor` o `end`; `insertFormat`: `json` o `text`.
- `id`: guarda el resultado para `{{value:id}}`.

## Escribir con un formulario

```composio
type: form
tool: GITHUB_CREATE_AN_ISSUE
label: Abrir issue
description: Rellena el título y el cuerpo.
submit: Crear issue
result: notice
successMessage: Issue creado.
fields:
  - key: title
    label: Título
    required: true
  - key: body
    label: Cuerpo
    type: textarea
    placeholder: ¿Qué ha pasado?
    required: true
args:
  owner: jaminsmoke
  repo: Freemings
```

En tools de escritura el formulario siempre pide confirmación, igual que [[Botones]]; el permiso global debe estar activo.

---

← [[Acciones]] · [[Bloques]] · [[Variables]] →
