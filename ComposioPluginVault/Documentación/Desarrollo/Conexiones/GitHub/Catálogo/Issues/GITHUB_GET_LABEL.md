---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_LABEL"
nombre: "Una etiqueta"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "Una etiqueta"
---
# Una etiqueta

Tool `GITHUB_GET_LABEL` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_LABEL`
- **Familia**: Issues
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields`
- **Datos verificados**: Etiqueta `bug` de `ComposioHQ/composio`: color `d73a4a`, `default: true`, «Something isn't working», id `6602952271`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Trae una etiqueta del repositorio por su nombre, con color, descripción y si es de las de serie.

```composio
type: fields
tool: GITHUB_GET_LABEL
label: Etiqueta bug
refresh: open
ttl: 300
props:
  - path: name
    label: Nombre
    format: badge
    map:
      bug: red
  - path: description
    label: Descripción
  - path: color
    label: Color
    prefix: "#"
  - path: default
    label: De serie
    format: boolean
  - path: url
    label: API
    format: link
args:
  owner: ComposioHQ
  repo: composio
  name: bug
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_LABEL
path: description
label: Qué significa «bug»
refresh: manual
args:
  owner: ComposioHQ
  repo: composio
  name: bug
```
