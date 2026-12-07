---
tags:
  - composio
  - github-tool
slug: "GITHUB_RUN_GRAPH_QL_QUERY"
nombre: "Ejecutar una consulta GraphQL"
familia: "API y utilidades"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Ejecutar una consulta GraphQL"
---

# Ejecutar una consulta GraphQL

Tool `GITHUB_RUN_GRAPH_QL_QUERY` · escritura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RUN_GRAPH_QL_QUERY`
- **Familia**: API y utilidades
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Acepta **cualquier** consulta o mutación GraphQL v4, así que el riesgo depende del texto: una mutación cambia datos igual que su tool equivalente. El límite es de unos 5.000 puntos por hora.

Ejecuta una consulta o mutación GraphQL arbitraria contra la API v4 de GitHub.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RUN_GRAPH_QL_QUERY
label: Ejecutar una consulta GraphQL
description: Ejecuta una consulta o mutación GraphQL arbitraria contra la API v4 de GitHub.
submit: Ejecutar consulta
result: notice
fields:
  - key: query
    label: "Consulta GraphQL"
    type: textarea
    required: true
```

> [!danger] Escritura
> Puede contener mutaciones: borra o cambia datos sin las salvaguardas de una tool concreta. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
