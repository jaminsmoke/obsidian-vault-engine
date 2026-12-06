---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_A_USER"
nombre: "Redes sociales de un usuario"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Redes del usuario"
---
# Redes sociales de un usuario

Tool `GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `social_accounts: []` para `jaminsmoke`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Cuentas sociales enlazadas en el perfil público (Mastodon, LinkedIn, etc.).

```composio
type: list
tool: GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_A_USER
label: "Redes sociales"
path: "social_accounts"
limit: 20
item: "{{provider}} · {{url}}"
empty: "Este usuario no enlaza redes sociales."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_A_USER
label: "Consultar redes"
args:
  username: "jaminsmoke"
```
