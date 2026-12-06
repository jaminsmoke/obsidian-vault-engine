---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER"
nombre: "Redes sociales de la cuenta"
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
  - "Redes propias"
---
# Redes sociales de la cuenta

Tool `GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `details: []` para la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Redes enlazadas por el usuario del token, bajo la clave `details`.

```composio
type: list
tool: GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER
label: "Redes de la cuenta"
path: "details"
limit: 20
item: "{{provider}} · {{url}}"
empty: "La cuenta no enlaza redes sociales."
refresh: open
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_SOCIAL_ACCOUNTS_FOR_THE_AUTHENTICATED_USER
label: "Actualizar redes"
```
