---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_CODESPACE"
nombre: "Borrar un codespace"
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
  - "Borrar un codespace"
---

# Borrar un codespace

Tool `GITHUB_DELETE_CODESPACE` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_CODESPACE`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: La cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; borra el codespace con sus cambios sin confirmar y su almacenamiento; lo que esté en Git se conserva.

Elimina un codespace de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_CODESPACE
label: Borrar un codespace
description: Elimina un codespace de la cuenta autenticada.
submit: Borrar codespace
result: notice
fields:
  - key: codespace_name
    label: "Nombre del codespace"
    required: true
    default: "ideal-waddle-abc123"
```

> [!danger] Escritura destructiva
> Se pierden los cambios que no estén en Git y el almacenamiento asociado. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
