---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_REFERENCE"
nombre: "Mover una referencia"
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
  - "Mover una referencia"
---

# Mover una referencia

Tool `GITHUB_UPDATE_A_REFERENCE` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_REFERENCE`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Por defecto solo permite avance rápido; `force: true` reescribe la rama o tag y puede perder commits. Para tags publicados, el cambio afecta a quien ya los descargó.

Apunta una rama o tag existente a otro commit.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_REFERENCE
label: Mover una referencia
description: Apunta una rama o tag existente a otro commit.
submit: Mover referencia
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
  - key: ref
    label: "Referencia"
    required: true
    default: "refs/heads/prueba-git"
  - key: sha
    label: "SHA nuevo"
    required: true
    default: "72b41822008e4268c6d2f79254556fc4ba02c81e"
  - key: force
    label: "Forzar"
    type: checkbox
    default: "false"
```

> [!danger] Escritura
> Destructiva con `force`: reescribe la historia de la rama o mueve un tag ya publicado. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
