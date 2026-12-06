---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_THE_PEOPLE_THE_AUTHENTICATED_USER_FOLLOWS"
nombre: "Seguidos de la cuenta"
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
  - "Seguidos propios"
---
# Seguidos de la cuenta

Tool `GITHUB_LIST_THE_PEOPLE_THE_AUTHENTICATED_USER_FOLLOWS` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_THE_PEOPLE_THE_AUTHENTICATED_USER_FOLLOWS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `users: []` para la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Cuentas que sigue el usuario del token, bajo la clave `users` (distinta de la variante por usuario).

```composio
type: list
tool: GITHUB_LIST_THE_PEOPLE_THE_AUTHENTICATED_USER_FOLLOWS
label: "Cuentas seguidas"
path: "users"
limit: 20
item: "{{login}}"
link: "{{html_url}}"
empty: "La cuenta no sigue a nadie."
refresh: open
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_THE_PEOPLE_THE_AUTHENTICATED_USER_FOLLOWS
label: "Actualizar seguidos"
```
