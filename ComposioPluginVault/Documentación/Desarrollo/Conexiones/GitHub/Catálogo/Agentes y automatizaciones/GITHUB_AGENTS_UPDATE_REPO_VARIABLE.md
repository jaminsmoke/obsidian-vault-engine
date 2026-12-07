---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_UPDATE_REPO_VARIABLE"
nombre: "Actualizar una variable de repositorio"
familia: "Agentes y automatizaciones"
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
  - "Actualizar una variable de repositorio"
---

# Actualizar una variable de repositorio

Tool `GITHUB_AGENTS_UPDATE_REPO_VARIABLE` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_UPDATE_REPO_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo cambia el valor: el nombre identifica la variable y no se puede renombrar desde esta tool.

Cambia el valor de una variable de Actions de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_UPDATE_REPO_VARIABLE
label: Actualizar una variable de repositorio
description: Cambia el valor de una variable de Actions de un repositorio.
submit: Guardar variable
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: name
    label: "Nombre"
    required: true
    default: "ENTORNO"
  - key: value
    label: "Valor"
    type: textarea
    required: true
    default: "staging"
```

> [!warning] Escritura
> Afecta a los workflows que usan `vars.NOMBRE`; el siguiente run ya lee el valor nuevo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
