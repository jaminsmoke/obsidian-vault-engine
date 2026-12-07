---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_STATUS_CHECK_PROTECTION"
nombre: "Quitar la protección de checks de una rama"
familia: "Checks y estado"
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
  - "Quitar la protección de checks de una rama"
---

# Quitar la protección de checks de una rama

Tool `GITHUB_REMOVE_STATUS_CHECK_PROTECTION` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_STATUS_CHECK_PROTECTION`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `main` de `PersonalBar` no está protegida, así que hoy responde 404.

Elimina por completo la exigencia de checks de estado en la rama.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_STATUS_CHECK_PROTECTION
label: Quitar la protección de checks de una rama
description: Elimina por completo la exigencia de checks de estado en la rama.
submit: Ejecutar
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

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Sin esta protección se puede fusionar sin que pasen los checks.
