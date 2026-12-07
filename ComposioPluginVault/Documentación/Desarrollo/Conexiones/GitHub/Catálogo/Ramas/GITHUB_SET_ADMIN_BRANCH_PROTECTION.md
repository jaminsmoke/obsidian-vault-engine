---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_ADMIN_BRANCH_PROTECTION"
nombre: "Aplicar la protección a administradores"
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
  - "Aplicar la protección a administradores"
---

# Aplicar la protección a administradores

Tool `GITHUB_SET_ADMIN_BRANCH_PROTECTION` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_ADMIN_BRANCH_PROTECTION`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. La rama debe tener ya reglas de protección; sin ellas la llamada falla.

Hace que las reglas de protección de una rama se apliquen también a los administradores.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_ADMIN_BRANCH_PROTECTION
label: Aplicar la protección a administradores
description: Hace que las reglas de protección de una rama se apliquen también a los administradores.
submit: Aplicar a admins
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
> Quita a los administradores la capacidad de saltarse las reglas de la rama. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
