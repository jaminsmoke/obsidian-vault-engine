---
tags:
  - composio
  - bloques
---

# Formularios

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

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
- `options`: valores estáticos del `select`.
- `optionsFrom`: opciones dinámicas de un `select` desde una tool de lectura.
- `default`: valor inicial; en `checkbox` se compara con `true`.
- `placeholder`, `required`.

`textarea` ocupa varias líneas; `number` convierte el valor a número; `date` usa el selector de fecha nativo; `checkbox` envía `true`/`false`; `select` añade una opción vacía al principio. Si un campo `required` queda vacío, el formulario muestra el error y no ejecuta.

## Opciones dinámicas

Un `select` puede cargar sus opciones desde otra tool de lectura. Es útil para ramas: el formulario consulta las ramas reales del repositorio y evita escribir una rama que no existe.

```composio
type: form
tool: GITHUB_GET_A_BRANCH
label: Ver rama
fields:
  - key: owner
    label: Propietario
    default: SiberIA-Solutions
    required: true
  - key: repo
    label: Repositorio
    default: WebLandingPage
    required: true
  - key: branch
    label: Rama
    type: select
    required: true
    optionsFrom:
      tool: GITHUB_LIST_BRANCHES
      pages: 10
      args:
        owner: "{{owner}}"
        repo: "{{repo}}"
        per_page: 100
      path: branches
      valuePath: name
      labelPath: name
```

`optionsFrom` admite `tool`, `args`, `path`, `valuePath`, `labelPath`, `pages` y `pageParam`. Las variables de `args` se resuelven primero con los campos del formulario y los `args` fijos del bloque; después siguen las [[Variables]] normales. Al cambiar `owner` o `repo`, el selector se vuelve a cargar.

Con `pages: 10` la consulta pide hasta 10 páginas y acumula los resultados. Se detiene en la primera página incompleta, así que un repositorio con 9 ramas hace una sola petición y uno con más de 100 sigue con la siguiente. `per_page` debe coincidir con el tamaño de página de la tool (100 en el catálogo de GitHub); `pageParam` permite cambiar el nombre del argumento de página y vale `page` por defecto. El límite es de 20 páginas por campo.

Cada página se cachea como cualquier bloque, por `tool + args` y TTL. Si falla una página posterior, se conservan las opciones ya cargadas; si falla la primera, se muestra el error debajo del campo y se conservan las `options` estáticas como respaldo. La tool de `optionsFrom` debe ser de lectura.

El mismo mecanismo se usa para los tags de release (`GITHUB_LIST_REPOSITORY_TAGS`) y los entornos de despliegue (`GITHUB_LIST_ENVIRONMENTS`).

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

← [[Acciones]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Variables]] →
