---
tags:
  - composio
  - bloques
---

# Campos

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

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
    map:
      jaminsmoke: green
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

- `path`: ruta dentro de `result.data`, también anidada: `owner.login`.
- `label`: etiqueta de la fila.
- `template`: alternativa a `path`, con `{{campo}}` o `{{owner.login}}`.
- `format`: `text`, `number`, `date`, `relative`, `boolean`, `badge`, `link`, `image`, `json`. Con `image`, `hrefPath` es la URL de la imagen cuando el valor no lo es.
- `prefix` / `suffix`: texto alrededor del valor.
- `decimals`: decimales para `number`.
- `hrefPath`: URL para `link` cuando el texto no es la URL.
- `map`: colores de `badge`, por ejemplo `{ active: green }`.

`relative` muestra «hace 2 días», «ayer», «anteayer» o «dentro de 3 horas» según la fecha local. Un campo vacío se muestra como `—`.

## Bloque

- `tool`: slug de la tool.
- `args`: argumentos de la tool; las cadenas resuelven variables.
- `label`, `refresh`, `ttl` e `id` funcionan igual que en [[Valores]].
- La clave es `props`, no `fields`: `fields` es del bloque [[Formularios]].

## Repositorio con argumentos

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
label: Repositorio
refresh: open
ttl: 120
props:
  - path: full_name
    label: Repo
    format: link
    hrefPath: html_url
  - template: "{{owner.login}}/{{name}}"
    label: Ruta
  - path: stargazers_count
    label: Estrellas
    format: number
    decimals: 0
  - path: pushed_at
    label: Último push
    format: relative
  - path: archived
    label: Archivado
    format: boolean
args:
  owner: jaminsmoke
  repo: Freemings
```

> [!tip] Cuándo usarlo
> Sustituye a varios bloques `value` seguidos que consultan la misma tool. Una llamada, un bloque, una caché.

---

← [[Valores]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Listas]] →
