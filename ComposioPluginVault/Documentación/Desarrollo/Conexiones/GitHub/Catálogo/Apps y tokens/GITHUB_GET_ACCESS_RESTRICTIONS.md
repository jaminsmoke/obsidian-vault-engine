---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ACCESS_RESTRICTIONS"
nombre: "Ver las restricciones de acceso de una rama"
familia: "Apps y tokens"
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
  - "Ver las restricciones de acceso de una rama"
---

# Ver las restricciones de acceso de una rama

Tool `GITHUB_GET_ACCESS_RESTRICTIONS` · lectura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ACCESS_RESTRICTIONS`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Necesita `branch`. Si la rama no existe o no está protegida, devuelve los campos en `null` y un `composio_execution_message` que lo explica.

Devuelve las apps, equipos y usuarios con acceso a una rama protegida.

> [!note] Respuesta verificada
> En la rama `main` de `obsidian-composio-tools`, que no está protegida, devuelve `apps: null`, `apps_url: null` y el mensaje de que no hay restricciones.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_ACCESS_RESTRICTIONS
label: Ver las restricciones de acceso de una rama
description: Devuelve las apps, equipos y usuarios con acceso a una rama protegida.
submit: Ver restricciones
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
  - key: branch
    label: "Rama"
    required: true
    default: "main"

```
