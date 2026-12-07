---
tags:
  - composio
  - github-tool
slug: "GITHUB_STOP_A_CODESPACE_FOR_AN_ORGANIZATION_USER"
nombre: "Parar el codespace de un miembro"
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
  - "Parar el codespace de un miembro"
---

# Parar el codespace de un miembro

Tool `GITHUB_STOP_A_CODESPACE_FOR_AN_ORGANIZATION_USER` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_STOP_A_CODESPACE_FOR_AN_ORGANIZATION_USER`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: La cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; requiere ser administrador de la organización; el usuario debe pertenecer a ella.

Detiene el codespace de un miembro de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_STOP_A_CODESPACE_FOR_AN_ORGANIZATION_USER
label: Parar el codespace de un miembro
description: Detiene el codespace de un miembro de la organización.
submit: Parar codespace
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
  - key: codespace_name
    label: "Nombre del codespace"
    required: true
    default: "ideal-waddle-abc123"
```

> [!warning] Escritura
> Corta el trabajo en curso de otra persona; avísala antes. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
