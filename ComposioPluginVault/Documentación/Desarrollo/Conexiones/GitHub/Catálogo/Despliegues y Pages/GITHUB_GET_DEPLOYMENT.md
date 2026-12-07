---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEPLOYMENT"
nombre: "Datos de un despliegue"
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
  - "Datos de un despliegue"
---

# Datos de un despliegue

Tool `GITHUB_GET_DEPLOYMENT` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DEPLOYMENT`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: `creator.login` es `github-pages[bot]` cuando el despliegue lo lanza Pages y no una persona.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_DEPLOYMENT
label: Datos de un despliegue
refresh: manual
props:
  - path: id
    label: "Id"
  - path: ref
    label: "Rama o tag"
  - path: environment
    label: "Entorno"
  - path: task
    label: "Tarea"
  - path: sha
    label: "Commit"
  - path: creator.login
    label: "Autor"
  - path: created_at
    label: "Creado"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
