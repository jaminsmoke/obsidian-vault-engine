---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_DISCUSSION"
nombre: "Borrar una discusión de equipo"
familia: "Discusiones"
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
  - "Borrar una discusión de equipo"
---

# Borrar una discusión de equipo

Tool `GITHUB_DELETE_DISCUSSION` · escritura · Discusiones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_DISCUSSION`
- **Familia**: Discusiones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba y el endpoint de discusiones de equipo que usa la tool está retirado, así que la llamada acabaría en 404 como las lecturas. Se documenta el contrato para que la ficha no quede vacía, pero la tool no puede funcionar en GitHub. Es irreversible: no hay restauración por API.

Elimina una discusión de equipo y todos sus comentarios.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_DISCUSSION
label: Borrar una discusión de equipo
description: Elimina una discusión de equipo y todos sus comentarios.
submit: Borrar discusión
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: team_slug
    label: "Equipo"
    required: true
    default: "core"
  - key: discussion_number
    label: "Número de discusión"
    type: number
    required: true
    default: 1
```

> [!danger] Escritura
> Destructiva: borra la discusión y sus comentarios sin vuelta atrás. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
