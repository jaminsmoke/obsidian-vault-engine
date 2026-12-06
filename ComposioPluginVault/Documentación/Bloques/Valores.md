---
tags:
  - composio
  - bloques
---

# Valores

Parte de [[Bloques]].

> [!summary] Un dato de un GET
> Ejecuta una tool de lectura y muestra un campo con formato y refresco.

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
label: GitHub
format: badge
map:
  jaminsmoke: green
refresh: open
ttl: 60
```

## Campos

- `tool`: slug de la tool.
- `args`: argumentos de la tool; las cadenas resuelven variables.
- `path`: ruta simple dentro de `result.data`: `login`, `data.login`, `[0].full_name`.
- `template`: alternativa a `path`: `"{{name}} (@{{login}})"`.
- `format`: `text`, `number`, `date`, `boolean`, `badge`, `link`, `image`, `list`, `json`.
- `prefix` / `suffix`: texto alrededor del valor.
- `decimals`: decimales para `number`.
- `hrefPath`: URL para `link` e `image` cuando el valor no es la URL.
- `imageWidth` / `imageHeight`: tamaño de la imagen en píxeles; si solo pones uno, conserva la proporción.
- `plain`: quita la tarjeta, la cabecera y el estado; deja solo el contenido.
- `map`: colores de `badge`, por ejemplo `{ jaminsmoke: green }`.
- `id`: guarda el valor mostrado para usarlo con `{{value:id}}`.

## Argumentos

`args` pasa parámetros a la tool. Acepta texto, números, booleanos y listas, y resuelve variables en las cadenas. Es la diferencia entre consultar «el usuario autenticado» y consultar un repositorio concreto.

```composio
type: value
tool: GITHUB_GET_A_REPOSITORY
path: stargazers_count
label: Estrellas
format: number
decimals: 0
prefix: "★ "
suffix: " estrellas"
refresh: manual
args:
  owner: jaminsmoke
  repo: Freemings
```

## Avatar

`format: image` pinta la URL como imagen. Usa `hrefPath` si el texto que quieres mostrar no es la URL de la imagen.

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: avatar_url
label: Avatar de GitHub
format: image
imageWidth: 96
refresh: open
ttl: 300
```

Por defecto la imagen se limita a 160 px de alto. `imageWidth` e `imageHeight` mandan sobre ese límite.

### Imagen limpia, sin tarjeta

`plain: true` quita el borde, el fondo, la cabecera y el estado. Es lo que quieres para un avatar suelto en la nota, sin el contenedor del bloque. Al no haber cabecera tampoco hay botón ↻: usa `refresh: open` o `refresh: interval`.

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: avatar_url
format: image
imageWidth: 64
imageHeight: 64
plain: true
refresh: open
ttl: 300
```

## En línea con el texto

Un bloque cercado siempre ocupa su propia línea. Para un dato dentro de una frase, usa código inline con el prefijo `composio:`:

```markdown
Conectado como `composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=avatar_url format=image width=20 height=20` JaminSmoke.
```

Admite `tool`, `path`, `format`, `width`, `height`, `prefix`, `suffix` y `decimals`. Es para lecturas simples: no acepta `args`, `refresh` ni `ttl`; usa la caché general del plugin. Para argumentos, filtros o refresco, usa el bloque normal.

> [!note] Vista de lectura
> Obsidian gestiona el código inline en Live Preview y no lo entrega al postprocesador. La variante `composio:` se pinta al cambiar a **vista de lectura**; el bloque `plain` funciona en ambas.

## Fecha y booleano

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: created_at
label: Cuenta creada
format: date
refresh: manual
```

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: site_admin
label: Administrador
format: boolean
refresh: manual
```

## Enlace con texto propio

`path` es el texto y `hrefPath` la URL. Sin `hrefPath`, el texto tiene que ser ya una URL `http` o `https`.

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
hrefPath: html_url
label: Perfil
format: link
refresh: manual
```

## Lista y JSON

`format: list` pinta un array simple; `item` elige qué campo se ve en cada línea. Para listas con enlaces o subtítulos, usa [[Listas]].

```composio
type: value
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
label: Nombres de repos
format: list
item: "{{full_name}}"
refresh: manual
```

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: plan
label: Plan
format: json
refresh: manual
```

Solo admite tools de lectura.

---

← [[Ejemplos]] · [[Bloques]] · [[Campos]] →
