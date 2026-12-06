---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_THE_PEOPLE_A_USER_FOLLOWS"
nombre: "Seguidos de un usuario"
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
  - "Personas seguidas"
---
# Seguidos de un usuario

Tool `GITHUB_LIST_THE_PEOPLE_A_USER_FOLLOWS` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_THE_PEOPLE_A_USER_FOLLOWS`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `details: []` para `jaminsmoke`; variante de `LIST_FOLLOWING_FOR_USER` que envuelve la lista en `details`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Misma información que «a quién sigue», con la lista bajo la clave `details`.

```composio
type: list
tool: GITHUB_LIST_THE_PEOPLE_A_USER_FOLLOWS
label: "Personas seguidas"
path: "details"
limit: 20
item: "{{login}}"
link: "{{html_url}}"
empty: "Sin cuentas seguidas."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_THE_PEOPLE_A_USER_FOLLOWS
label: "Consultar seguidas"
args:
  username: "jaminsmoke"
```
