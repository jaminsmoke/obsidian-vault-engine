---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_LIST_SUGGESTIONS"
nombre: "Listar sugerencias de un issue"
familia: "Issues"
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
  - "Listar sugerencias de un issue"
---

# Listar sugerencias de un issue

Tool `GITHUB_ISSUES_LIST_SUGGESTIONS` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ISSUES_LIST_SUGGESTIONS`
- **Familia**: Issues
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Devuelve `details: []` cuando el issue no tiene sugerencias: la lista vacía es la respuesta correcta, no un fallo.

Lista las sugerencias de IA asociadas a un issue, si las hay.

> [!note] Respuesta verificada
> En el issue 1 del repositorio de prueba devuelve `{ "details": [] }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ISSUES_LIST_SUGGESTIONS
label: Listar sugerencias de un issue
description: Lista las sugerencias de IA asociadas a un issue, si las hay.
submit: Listar sugerencias
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: issue_number
    label: "Número del issue"
    type: number
    required: true
    default: 1
```
