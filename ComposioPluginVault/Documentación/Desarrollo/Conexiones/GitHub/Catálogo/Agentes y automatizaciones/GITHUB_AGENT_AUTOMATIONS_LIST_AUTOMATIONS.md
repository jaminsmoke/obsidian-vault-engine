---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATIONS"
nombre: "Listar automatizaciones del agente"
familia: "Agentes y automatizaciones"
tipo: "lectura"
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
  - "Listar automatizaciones del agente"
---

# Listar automatizaciones del agente

Tool `GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATIONS` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATIONS`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `type` filtra entre personales y compartidas; sin automatizaciones la lista llega vacía.

Lista las automatizaciones del agente de la cuenta.

> [!note] Respuesta verificada
> Devuelve `{ "details": [] }`: la cuenta no tiene automatizaciones.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENT_AUTOMATIONS_LIST_AUTOMATIONS
label: Listar automatizaciones del agente
description: Lista las automatizaciones del agente de la cuenta.
submit: Listar automatizaciones
result: notice
fields:
  - key: per_page
    label: "Resultados por página"
    type: number
    default: 30
```
