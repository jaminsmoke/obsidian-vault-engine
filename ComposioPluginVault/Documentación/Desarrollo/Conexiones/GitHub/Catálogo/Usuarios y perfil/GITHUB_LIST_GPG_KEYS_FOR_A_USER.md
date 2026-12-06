---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GPG_KEYS_FOR_A_USER"
nombre: "Claves GPG de un usuario"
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
  - "Claves GPG"
---
# Claves GPG de un usuario

Tool `GITHUB_LIST_GPG_KEYS_FOR_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GPG_KEYS_FOR_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `gpg_keys: []` para `jaminsmoke`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Claves GPG públicas del usuario, con las que firma commits. Esta cuenta no tiene.

```composio
type: list
tool: GITHUB_LIST_GPG_KEYS_FOR_A_USER
label: "Claves GPG"
path: "gpg_keys"
limit: 20
item: "{{key_id}}"
empty: "Este usuario no tiene claves GPG."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_GPG_KEYS_FOR_A_USER
label: "Revisar claves GPG"
args:
  username: "jaminsmoke"
```
