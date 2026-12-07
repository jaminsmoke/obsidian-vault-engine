---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_APP_ACCESS_RESTRICTIONS"
nombre: "Quitar las Apps de una rama protegida"
familia: "Apps y tokens"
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
  - "Quitar las Apps de una rama protegida"
---

# Quitar las Apps de una rama protegida

Tool `GITHUB_REMOVE_APP_ACCESS_RESTRICTIONS` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_APP_ACCESS_RESTRICTIONS`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Deja la lista de Apps vacía sin tocar las restricciones de usuarios y equipos; un 404 se devuelve como lista vacía.

Elimina todas las Apps con permiso de empuje en una rama protegida.

> [!info] Autenticación
> Token de usuario con administración del repositorio, o installation token con ese permiso.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_APP_ACCESS_RESTRICTIONS
label: Quitar las Apps de una rama protegida
description: Elimina todas las Apps con permiso de empuje en una rama protegida.
submit: Quitar Apps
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

> [!warning] Escritura
> Ninguna App podrá saltarse la restricción de empuje de esa rama. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
