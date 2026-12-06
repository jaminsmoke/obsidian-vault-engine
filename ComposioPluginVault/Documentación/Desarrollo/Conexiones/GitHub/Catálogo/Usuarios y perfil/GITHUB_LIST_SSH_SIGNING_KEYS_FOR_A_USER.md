---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SSH_SIGNING_KEYS_FOR_A_USER"
nombre: "Claves de firma SSH"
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
  - "Firma SSH"
---
# Claves de firma SSH

Tool `GITHUB_LIST_SSH_SIGNING_KEYS_FOR_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SSH_SIGNING_KEYS_FOR_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `keys: []` para `jaminsmoke`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Claves SSH usadas para firmar commits y tags. Esta cuenta no tiene ninguna.

```composio
type: list
tool: GITHUB_LIST_SSH_SIGNING_KEYS_FOR_A_USER
label: "Claves de firma"
path: "keys"
limit: 20
item: "{{title}}"
empty: "Este usuario no tiene claves de firma SSH."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_SSH_SIGNING_KEYS_FOR_A_USER
label: "Revisar claves de firma"
args:
  username: "jaminsmoke"
```
