---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPOSITORY_FROM_AN_UNPUBLISHED_CODESPACE"
nombre: "Publicar un codespace como repositorio"
familia: "Codespaces"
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
  - "Publicar un codespace como repositorio"
---

# Publicar un codespace como repositorio

Tool `GITHUB_CREATE_A_REPOSITORY_FROM_AN_UNPUBLISHED_CODESPACE` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPOSITORY_FROM_AN_UNPUBLISHED_CODESPACE`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: La cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; el codespace debe ser **no publicado**; `private` decide la visibilidad del repositorio nuevo y el estado actual pasa a ser el primer commit.

Crea un repositorio con el contenido de un codespace sin publicar.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REPOSITORY_FROM_AN_UNPUBLISHED_CODESPACE
label: Publicar un codespace como repositorio
description: Crea un repositorio con el contenido de un codespace sin publicar.
submit: Publicar repositorio
result: notice
fields:
  - key: codespace_name
    label: "Nombre del codespace"
    required: true
    default: "ideal-waddle-abc123"
  - key: name
    label: "Nombre del repositorio"
    required: true
    default: "mi-proyecto"
  - key: private
    label: "Privado"
    type: checkbox
    default: "true"
```

> [!warning] Escritura
> Publica el contenido del codespace en GitHub: con `private` desmarcado queda visible para todo el mundo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
