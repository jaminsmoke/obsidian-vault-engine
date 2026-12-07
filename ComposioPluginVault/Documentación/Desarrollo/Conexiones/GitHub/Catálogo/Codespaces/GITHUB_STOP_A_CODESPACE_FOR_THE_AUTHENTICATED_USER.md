---
tags:
  - composio
  - github-tool
slug: "GITHUB_STOP_A_CODESPACE_FOR_THE_AUTHENTICATED_USER"
nombre: "Parar un codespace"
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
  - "Parar un codespace"
---

# Parar un codespace

Tool `GITHUB_STOP_A_CODESPACE_FOR_THE_AUTHENTICATED_USER` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_STOP_A_CODESPACE_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: La cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; parar detiene el cómputo pero mantiene el almacenamiento y los cambios; el contenedor se reconstruye al arrancar.

Detiene un codespace de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_STOP_A_CODESPACE_FOR_THE_AUTHENTICATED_USER
label: Parar un codespace
description: Detiene un codespace de la cuenta autenticada.
submit: Parar codespace
result: notice
fields:
  - key: codespace_name
    label: "Nombre del codespace"
    required: true
    default: "ideal-waddle-abc123"
```

> [!warning] Escritura
> Corta la sesión en curso de ese codespace; es reversible arrancándolo de nuevo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
