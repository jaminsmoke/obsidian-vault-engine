---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_THE_AUTHENTICATED_USER"
nombre: "Get the authenticated user"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - value
  - button
  - actions
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Perfil"
---

# Perfil

Tool `GITHUB_GET_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_THE_AUTHENTICATED_USER · GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuario
- **Bloques compatibles**: `value`, `fields`, [[Inline]], `button`, `actions`
- **Recomendado**: `value` para un dato, `fields` para varios, inline para una frase
- **Limitaciones**: Solo lectura en los ejemplos de datos. No necesita `args`, así que inline funciona. La bio puede estar vacía y entonces no se pinta.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


Valor dinámico desde GitHub:

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
label: GitHub
format: badge
map:
  jaminsmoke: green
refresh: manual
```

## Avatar limpio

Sin tarjeta ni cabecera, solo la imagen:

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

## Avatar en línea

Conectado como `composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=avatar_url format=image width=24 height=24` JaminSmoke.

## Perfil completo

Avatar, nombre, usuario y bio en una sola ficha, sin bloques alrededor:

`composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=avatar_url format=image width=40 height=40` **`composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=name`** · @`composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=login`

`composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=bio`

Nombre:

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: name
label: Nombre
refresh: manual
```

Botón de solo lectura:

```composio
type: button
tool: GITHUB_GET_THE_AUTHENTICATED_USER
label: Actualizar perfil
result: inline
```

Acciones:

```composio
type: actions
label: Acciones de GitHub
buttons:
  - label: Actualizar perfil
    tool: GITHUB_GET_THE_AUTHENTICATED_USER
    result: inline
  - label: Listar repos
    tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
    result: inline
```

## Ejemplo compatible

Campos del perfil en formato de filas.

```composio
type: fields
tool: GITHUB_GET_THE_AUTHENTICATED_USER
label: Perfil en filas
refresh: manual
props:
  - path: login
    label: Login
  - path: name
    label: Nombre
  - path: public_repos
    label: Repos públicos
    format: number
```
