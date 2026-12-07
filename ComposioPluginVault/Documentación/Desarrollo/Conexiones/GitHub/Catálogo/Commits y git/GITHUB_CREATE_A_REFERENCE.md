---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REFERENCE"
nombre: "Crear una referencia"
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
  - "Crear una referencia"
---

# Crear una referencia

Tool `GITHUB_CREATE_A_REFERENCE` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REFERENCE`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `ref` lleva el prefijo completo (`refs/heads/nombre` o `refs/tags/nombre`); solo crea referencias nuevas y falla si ya existe.

Crea una rama o un tag nuevo apuntando a un SHA.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REFERENCE
label: Crear una referencia
description: Crea una rama o un tag nuevo apuntando a un SHA.
submit: Crear referencia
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
    label: "SHA de destino"
    required: true
    default: "72b41822008e4268c6d2f79254556fc4ba02c81e"
```

> [!warning] Escritura
> Publica una rama o tag nuevo y puede disparar workflows. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
