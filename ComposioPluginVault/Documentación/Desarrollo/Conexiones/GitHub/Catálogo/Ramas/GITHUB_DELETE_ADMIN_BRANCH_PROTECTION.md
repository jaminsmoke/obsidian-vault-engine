---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ADMIN_BRANCH_PROTECTION"
nombre: "Quitar la protección a administradores"
familia: "Ramas"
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
  - "Quitar la protección a administradores"
---

# Quitar la protección a administradores

Tool `GITHUB_DELETE_ADMIN_BRANCH_PROTECTION` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ADMIN_BRANCH_PROTECTION`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo retira la obligación para administradores; las reglas de la rama siguen vigentes para el resto.

Deja de aplicar las reglas de una rama a los administradores.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ADMIN_BRANCH_PROTECTION
label: Quitar la protección a administradores
description: Deja de aplicar las reglas de una rama a los administradores.
submit: Quitar a admins
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: branch
    label: "Rama"
    required: true
    default: "main"
```

> [!warning] Escritura
> Permite a los administradores saltarse las reglas de la rama. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
