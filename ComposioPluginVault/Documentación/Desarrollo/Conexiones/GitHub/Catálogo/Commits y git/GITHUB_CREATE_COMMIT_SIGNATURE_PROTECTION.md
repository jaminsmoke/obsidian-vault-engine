---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_COMMIT_SIGNATURE_PROTECTION"
nombre: "Exigir commits firmados"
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
  - "Exigir commits firmados"
---

# Exigir commits firmados

Tool `GITHUB_CREATE_COMMIT_SIGNATURE_PROTECTION` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_COMMIT_SIGNATURE_PROTECTION`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Activa la protección de firma en la rama: a partir de ahí, los commits sin firma GPG válida se rechazan. La rama debe existir y estar protegida.

Obliga a que los commits nuevos de una rama estén firmados.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_COMMIT_SIGNATURE_PROTECTION
label: Exigir commits firmados
description: Obliga a que los commits nuevos de una rama estén firmados.
submit: Exigir firma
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

> [!warning] Escritura
> Bloquea los pushes sin firma válida, incluidas automatizaciones. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
