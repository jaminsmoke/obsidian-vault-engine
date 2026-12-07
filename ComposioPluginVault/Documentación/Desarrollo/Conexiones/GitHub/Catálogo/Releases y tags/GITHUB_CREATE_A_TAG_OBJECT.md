---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_TAG_OBJECT"
nombre: "Crear un objeto de tag"
familia: "Releases y tags"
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
  - "Crear un objeto de tag"
---

# Crear un objeto de tag

Tool `GITHUB_CREATE_A_TAG_OBJECT` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_TAG_OBJECT`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Crea el objeto anotado de git, **no** la release: para publicarla hace falta además `GITHUB_CREATE_A_RELEASE`. `object` es el SHA del commit, árbol o blob al que apunta.

Crea un tag anotado de git que apunta a un commit, árbol o blob concreto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_TAG_OBJECT
label: Crear un objeto de tag
description: Crea un tag anotado de git que apunta a un commit, árbol o blob concreto.
submit: Crear tag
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
  - key: tag
    label: "Tag"
    required: true
    default: "v0.0.1"
  - key: object
    label: "SHA de destino"
    required: true
  - key: type
    label: "Tipo"
    type: select
    options:
      - commit
      - tree
      - blob
    required: true
    default: "commit"
  - key: message
    label: "Mensaje"
    type: textarea
    required: true
  - key: tagger__name
    label: "Autor del tag"
```

> [!warning] Escritura
> Publica una referencia nueva en el repositorio; si el SHA no existe, falla. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
