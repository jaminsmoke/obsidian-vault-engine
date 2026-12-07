---
tags:
  - composio
  - github-tool
slug: "GITHUB_RUN_GRAPH_QL_RELAY_QUERY"
nombre: "Ejecutar una consulta GraphQL Relay"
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
  - "Ejecutar una consulta GraphQL Relay"
---

# Ejecutar una consulta GraphQL Relay

Tool `GITHUB_RUN_GRAPH_QL_RELAY_QUERY` · escritura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RUN_GRAPH_QL_RELAY_QUERY`
- **Familia**: API y utilidades
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Igual que su pareja, acepta mutaciones; además puede devolver `errors` junto a `data`, así que conviene revisar la respuesta aunque el estado sea correcto.

Ejecuta una consulta o mutación GraphQL resolviendo campos raíz por el contexto relay.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RUN_GRAPH_QL_RELAY_QUERY
label: Ejecutar una consulta GraphQL Relay
description: Ejecuta una consulta o mutación GraphQL resolviendo campos raíz por el contexto relay.
submit: Ejecutar consulta
result: notice
fields:
  - key: query
    label: "Consulta GraphQL"
    type: textarea
    required: true
```

> [!danger] Escritura
> Acepta mutaciones arbitrarias y puede alterar datos sin validación previa. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
