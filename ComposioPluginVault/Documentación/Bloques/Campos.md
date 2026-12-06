---
tags:
  - composio
  - bloques
---

# Campos

Parte de [[Bloques]].

> [!summary] Varios datos de una sola llamada
> Ejecuta una tool de lectura **una vez** y muestra varios campos con etiqueta, formato y enlace.

```composio
type: fields
tool: GITHUB_GET_THE_AUTHENTICATED_USER
label: Cuenta
refresh: open
ttl: 120
props:
  - path: login
    label: Usuario
    format: badge
  - path: name
    label: Nombre
  - path: public_repos
    label: Repos públicos
    format: number
  - path: html_url
    label: Perfil
    format: link
```

## Props

Cada elemento de `props`:

- `path`: ruta dentro de `result.data`.
- `label`: etiqueta de la fila.
- `template`: alternativa a `path`, con `{{campo}}`.
- `format`: `text`, `number`, `date`, `boolean`, `badge`, `link`, `json`.
- `prefix` / `suffix`: texto alrededor del valor.
- `decimals`: decimales para `number`.
- `hrefPath`: URL para `link` cuando el texto no es la URL.
- `map`: colores de `badge`, por ejemplo `{ active: green }`.

Un campo vacío se muestra como `—`.

## Bloque

- `refresh`, `ttl` y `id` funcionan igual que en [[Valores]].
- La clave es `props`, no `fields`: `fields` es del bloque [[Formularios]].

> [!tip] Cuándo usarlo
> Sustituye a varios bloques `value` seguidos que consultan la misma tool. Una llamada, un bloque, una caché.

---
← [[Valores]] · [[Bloques]] · [[Listas]] →
