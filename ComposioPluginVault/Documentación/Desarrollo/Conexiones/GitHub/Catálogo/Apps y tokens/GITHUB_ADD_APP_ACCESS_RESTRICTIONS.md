---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_APP_ACCESS_RESTRICTIONS"
nombre: "Permitir una App en una rama protegida"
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
  - "Permitir una App en una rama protegida"
---

# Permitir una App en una rama protegida

Tool `GITHUB_ADD_APP_ACCESS_RESTRICTIONS` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_APP_ACCESS_RESTRICTIONS`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. La rama debe tener ya restricciones de empuje activadas; `apps` es una lista de slugs y va en `args`.

Añade Apps a la lista que puede empujar a una rama protegida.

> [!info] Autenticación
> Puede llamarse con un token de usuario con permiso de administración del repositorio, o con un installation token de App con permiso de administración.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_APP_ACCESS_RESTRICTIONS
label: Permitir una App en una rama protegida
description: Añade Apps a la lista que puede empujar a una rama protegida.
submit: Añadir App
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
args:
  apps:
    - dependabot
```

> [!warning] Escritura
> Esa App podrá saltarse la restricción de empuje de la rama. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
