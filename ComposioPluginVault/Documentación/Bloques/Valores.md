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
refresh: open
ttl: 60
```

## Campos

- `tool`: slug de la tool.
- `path`: ruta simple dentro de `result.data`: `login`, `data.login`, `[0].full_name`.
- `template`: alternativa a `path`: `"{{name}} (@{{login}})"`.
- `format`: `text`, `number`, `date`, `boolean`, `badge`, `link`, `list`, `json`.
- `prefix` / `suffix`: texto alrededor del valor.
- `decimals`: decimales para `number`.
- `hrefPath`: URL para `link` cuando el texto no es la URL.
- `map`: colores de `badge`, por ejemplo `{ jaminsmoke: green }`.
- `id`: guarda el valor para usarlo con `{{value:id}}`.

## Formatos

- `text` — texto plano.
- `number` — número formateado en español.
- `date` — fecha local.
- `boolean` — Sí / No.
- `badge` — etiqueta con color.
- `link` — enlace si empieza por `http`.
- `list` — lista simple de un array.
- `json` — bloque JSON.

Solo admite tools de lectura.

---
← [[Ejemplos]] · [[Bloques]] · [[Campos]] →
