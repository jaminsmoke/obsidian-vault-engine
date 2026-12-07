---
tags:
  - composio
  - github-tool
slug: "GITHUB_LOOKUP_TOPIC_BY_NAME"
nombre: "Buscar un topic"
familia: "API y utilidades"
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
  - "Buscar un topic"
---

# Buscar un topic

Tool `GITHUB_LOOKUP_TOPIC_BY_NAME` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LOOKUP_TOPIC_BY_NAME`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Devuelve el id global del topic y sus estrellas; el topic `obsidian` tiene 790.

> [!note] Respuesta verificada
> Devuelve el id global del topic y sus estrellas; el topic obsidian tiene 790.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LOOKUP_TOPIC_BY_NAME
label: Buscar un topic
refresh: manual
props:
  - path: data.topic.name
    label: "Topic"
  - path: data.topic.stargazerCount
    label: "Estrellas"
  - path: data.topic.id
    label: "Id"
args:
  name: "obsidian"
```
