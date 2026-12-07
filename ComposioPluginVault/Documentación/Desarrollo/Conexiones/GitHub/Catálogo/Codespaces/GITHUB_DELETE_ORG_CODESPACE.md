---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ORG_CODESPACE"
nombre: "Borrar el codespace de un miembro"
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
  - "Borrar el codespace de un miembro"
---

# Borrar el codespace de un miembro

Tool `GITHUB_DELETE_ORG_CODESPACE` · escritura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ORG_CODESPACE`
- **Familia**: Codespaces
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: La cuenta no tiene Codespaces, así que no hay un codespace real sobre el que probar; requiere administrador de la organización y borra también el almacenamiento del miembro.

Elimina el codespace de un miembro de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ORG_CODESPACE
label: Borrar el codespace de un miembro
description: Elimina el codespace de un miembro de la organización.
submit: Borrar codespace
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

> [!danger] Escritura destructiva
> Destruye el codespace y los cambios sin confirmar de otra persona. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
