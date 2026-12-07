---
tags:
  - composio
  - github-tool
slug: "GITHUB_START_A_CODESPACE_FOR_THE_AUTHENTICATED_USER"
nombre: "Arrancar un codespace"
familia: "Notificaciones y social"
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
  - "Arrancar un codespace"
---

# Arrancar un codespace

Tool `GITHUB_START_A_CODESPACE_FOR_THE_AUTHENTICATED_USER` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_START_A_CODESPACE_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y la cuenta no tiene Codespaces. El codespace debe estar en estado `Available` o `Stopped`; `codespace_name` es el nombre, no el id.

Inicia un codespace existente de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_START_A_CODESPACE_FOR_THE_AUTHENTICATED_USER
label: Arrancar un codespace
description: Inicia un codespace existente de la cuenta autenticada.
submit: Arrancar
result: notice
fields:
  - key: codespace_name
    label: "Nombre del codespace"
    required: true
```

> [!warning] Escritura
> Consume cuota de cómputo hasta que se pare o expire. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
