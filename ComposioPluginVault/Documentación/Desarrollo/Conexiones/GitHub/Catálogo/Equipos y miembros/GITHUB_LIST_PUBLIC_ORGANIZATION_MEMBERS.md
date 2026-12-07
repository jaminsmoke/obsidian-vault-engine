---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_ORGANIZATION_MEMBERS"
nombre: "Listar miembros públicos de la organización"
familia: "Equipos y miembros"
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
  - "Listar miembros públicos de la organización"
---

# Listar miembros públicos de la organización

Tool `GITHUB_LIST_PUBLIC_ORGANIZATION_MEMBERS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_ORGANIZATION_MEMBERS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo miembros con pertenencia pública; el resto no aparece ni con administración.

Lista los miembros cuya pertenencia es pública.

> [!note] Respuesta verificada
> En `SiberIA-Solutions` devuelve `{ "members": [] }`: no hay pertenencias públicas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_PUBLIC_ORGANIZATION_MEMBERS
label: Listar miembros públicos de la organización
description: Lista los miembros cuya pertenencia es pública.
submit: Listar miembros
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: per_page
    label: "Resultados por página"
    type: number
    default: 30
```
