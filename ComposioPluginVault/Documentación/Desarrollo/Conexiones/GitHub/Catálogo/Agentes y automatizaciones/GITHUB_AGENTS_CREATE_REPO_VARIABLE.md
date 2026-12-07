---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_CREATE_REPO_VARIABLE"
nombre: "Crear una variable de repositorio"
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
  - "Crear una variable de repositorio"
---

# Crear una variable de repositorio

Tool `GITHUB_AGENTS_CREATE_REPO_VARIABLE` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_CREATE_REPO_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. La variable se referencia en los workflows como `vars.NOMBRE`; el nombre no admite espacios y el valor es visible en claro para quien lea el repositorio.

Crea una variable de Actions en un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_CREATE_REPO_VARIABLE
label: Crear una variable de repositorio
description: Crea una variable de Actions en un repositorio.
submit: Crear variable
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
    default: "produccion"
```

> [!warning] Escritura
> El valor de una variable es legible por cualquiera con acceso de escritura; no sirve para secretos. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
