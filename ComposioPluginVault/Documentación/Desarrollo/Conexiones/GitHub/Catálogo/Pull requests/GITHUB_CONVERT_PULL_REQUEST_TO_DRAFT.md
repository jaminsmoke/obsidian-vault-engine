---
tags:
  - composio
  - github-tool
slug: "GITHUB_CONVERT_PULL_REQUEST_TO_DRAFT"
nombre: "Convertir un PR en borrador"
familia: "Pull requests"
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
  - "Convertir un PR en borrador"
---

# Convertir un PR en borrador

Tool `GITHUB_CONVERT_PULL_REQUEST_TO_DRAFT` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CONVERT_PULL_REQUEST_TO_DRAFT`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Usa GraphQL y exige el **node ID** del PR (`pullRequestId`), no el número. Un PR en borrador no se puede fusionar hasta marcarlo listo.

Convierte un pull request abierto en borrador para que no se fusione.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CONVERT_PULL_REQUEST_TO_DRAFT
label: Convertir un PR en borrador
description: Convierte un pull request abierto en borrador para que no se fusione.
submit: Pasar a borrador
result: notice
fields:
  - key: pullRequestId
    label: "Node ID del PR"
    required: true
```

> [!warning] Escritura
> Bloquea la fusión y retira el PR de la cola de revisión. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
