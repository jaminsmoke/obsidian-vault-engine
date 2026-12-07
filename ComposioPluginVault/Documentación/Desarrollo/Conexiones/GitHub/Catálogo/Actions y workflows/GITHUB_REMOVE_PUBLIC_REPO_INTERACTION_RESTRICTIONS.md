---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_PUBLIC_REPO_INTERACTION_RESTRICTIONS"
nombre: "Quitar el límite de tus repos públicos"
familia: "Actions y workflows"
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
  - "Quitar el límite de tus repos públicos"
---

# Quitar el límite de tus repos públicos

Tool `GITHUB_REMOVE_PUBLIC_REPO_INTERACTION_RESTRICTIONS` · escritura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_PUBLIC_REPO_INTERACTION_RESTRICTIONS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `button` sin argumentos: la tool no acepta ninguno y el botón pide confirmación
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. No tiene argumentos: quita el límite de todos los repositorios públicos de la cuenta de una vez.

Elimina la restricción de interacción de todos los repositorios públicos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: button
tool: GITHUB_REMOVE_PUBLIC_REPO_INTERACTION_RESTRICTIONS
label: Quitar el límite de tus repos públicos
description: Elimina la restricción de interacción de todos los repositorios públicos.
confirm: true
variant: primary
result: notice
```

> [!warning] Escritura
> Reabre la interacción en todos tus repos públicos; la tool no acepta argumentos, el botón solo confirma. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
