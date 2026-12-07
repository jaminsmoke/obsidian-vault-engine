---
tags:
  - composio
  - github-tool
slug: "GITHUB_LOOKUP_NODES_BY_IDS"
nombre: "Buscar nodos por id"
familia: "API y utilidades"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Buscar nodos por id"
---

# Buscar nodos por id

Tool `GITHUB_LOOKUP_NODES_BY_IDS` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LOOKUP_NODES_BY_IDS`
- **Familia**: API y utilidades
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: Acepta ids globales de cualquier tipo y devuelve el `__typename` de cada uno; los ids inválidos aparecen en `errors`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LOOKUP_NODES_BY_IDS
path: nodes
label: Buscar nodos por id
item: "{{__typename}}"
subtitle: "{{id}}"
limit: 10
empty: Sin nodos.
args:
  ids: ["MDQ6VXNlcjgwNjkwMDE3","R_kgDONq0XwQ"]
```
