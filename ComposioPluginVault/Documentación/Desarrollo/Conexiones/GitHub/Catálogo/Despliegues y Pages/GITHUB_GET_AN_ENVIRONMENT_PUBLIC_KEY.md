---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ENVIRONMENT_PUBLIC_KEY"
nombre: "Clave pública de un entorno"
familia: "Despliegues y Pages"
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
  - "Clave pública de un entorno"
---

# Clave pública de un entorno

Tool `GITHUB_GET_AN_ENVIRONMENT_PUBLIC_KEY` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ENVIRONMENT_PUBLIC_KEY`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Es la clave con la que se cifra el valor de un secreto de entorno antes de enviarlo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_AN_ENVIRONMENT_PUBLIC_KEY
label: Clave pública de un entorno
refresh: manual
props:
  - path: key_id
    label: "Id de la clave"
  - path: key
    label: "Clave pública"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
