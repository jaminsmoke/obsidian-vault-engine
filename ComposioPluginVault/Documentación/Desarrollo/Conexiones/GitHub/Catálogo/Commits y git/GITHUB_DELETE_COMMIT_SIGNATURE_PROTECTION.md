---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_COMMIT_SIGNATURE_PROTECTION"
nombre: "Quitar la exigencia de firma"
familia: "Commits y git"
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
  - "Quitar la exigencia de firma"
---

# Quitar la exigencia de firma

Tool `GITHUB_DELETE_COMMIT_SIGNATURE_PROTECTION` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_COMMIT_SIGNATURE_PROTECTION`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Deja de exigir firmas GPG en la rama; los commits sin firma vuelven a aceptarse.

Desactiva la obligación de firmar commits en una rama.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_COMMIT_SIGNATURE_PROTECTION
label: Quitar la exigencia de firma
description: Desactiva la obligación de firmar commits en una rama.
submit: Quitar firma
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

> [!danger] Escritura
> Destructiva para la garantía: permite pushes sin firma verificada. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
