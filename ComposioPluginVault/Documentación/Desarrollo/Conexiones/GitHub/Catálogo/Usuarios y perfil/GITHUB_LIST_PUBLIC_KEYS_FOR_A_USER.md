---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_KEYS_FOR_A_USER"
nombre: "Claves SSH públicas"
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
  - "Claves SSH"
---
# Claves SSH públicas

Tool `GITHUB_LIST_PUBLIC_KEYS_FOR_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_KEYS_FOR_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 1 clave ed25519 (id 125765722), creada 2025-06-29 y usada por última vez 2026-05-31.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Claves SSH públicas del usuario. Es la vía que sí funciona para leer claves de esta cuenta, frente a los endpoints `/user/keys`.

```composio
type: table
tool: GITHUB_LIST_PUBLIC_KEYS_FOR_A_USER
label: "Claves SSH"
path: "keys"
limit: 20
refresh: open
args:
  username: "jaminsmoke"
columns:
- path: "id"
  label: "ID"
- path: "created_at"
  label: "Creada"
  format: date
- path: "last_used"
  label: "Último uso"
  format: date
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_PUBLIC_KEYS_FOR_A_USER
label: "Claves en lista"
path: "keys"
limit: 20
item: "{{id}}"
subtitle: "{{key}}"
refresh: open
args:
  username: "jaminsmoke"
```
