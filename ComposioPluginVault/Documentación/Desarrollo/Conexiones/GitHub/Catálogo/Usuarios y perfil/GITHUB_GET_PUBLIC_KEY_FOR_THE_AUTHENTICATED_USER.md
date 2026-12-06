---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PUBLIC_KEY_FOR_THE_AUTHENTICATED_USER"
nombre: "Clave pública de firma"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Clave pública"
---
# Clave pública de firma

Tool `GITHUB_GET_PUBLIC_KEY_FOR_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PUBLIC_KEY_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `key_id: 3380189982652154440` · clave RSA en base64 (`GgGqOnFY…`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Devuelve la clave pública que GitHub usa para firmar commits de la cuenta. Es la única que expone la conexión: no incluye claves SSH.

```composio
type: fields
tool: GITHUB_GET_PUBLIC_KEY_FOR_THE_AUTHENTICATED_USER
label: "Clave pública"
refresh: manual
props:
- path: "key_id"
  label: "ID de clave"
- path: "key"
  label: "Clave"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_GET_PUBLIC_KEY_FOR_THE_AUTHENTICATED_USER
label: "Leer clave pública"
description: "Consulta la clave al pulsar."
```
