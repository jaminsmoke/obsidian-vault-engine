---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_GISTS_FOR_THE_AUTHENTICATED_USER"
nombre: "Gists de la cuenta"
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
  - "Gists propios"
---
# Gists de la cuenta

Tool `GITHUB_LIST_GISTS_FOR_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_GISTS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `gists: []` para la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Gists del usuario del token, bajo la clave `gists`; incluye también los secretos, que la variante pública no muestra.

```composio
type: list
tool: GITHUB_LIST_GISTS_FOR_THE_AUTHENTICATED_USER
label: "Gists de la cuenta"
path: "gists"
limit: 20
item: "{{description}}"
link: "{{html_url}}"
empty: "La cuenta no tiene gists."
refresh: open
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_GISTS_FOR_THE_AUTHENTICATED_USER
label: "Actualizar gists"
```
