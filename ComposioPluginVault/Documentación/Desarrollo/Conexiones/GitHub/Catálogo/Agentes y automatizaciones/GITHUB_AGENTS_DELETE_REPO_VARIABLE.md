---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_DELETE_REPO_VARIABLE"
nombre: "Borrar una variable de repositorio"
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
  - "Borrar una variable de repositorio"
---

# Borrar una variable de repositorio

Tool `GITHUB_AGENTS_DELETE_REPO_VARIABLE` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_DELETE_REPO_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es idempotente: borrar una variable inexistente responde 204. Los workflows que la usan dejan de recibir el valor.

Elimina una variable de Actions de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_DELETE_REPO_VARIABLE
label: Borrar una variable de repositorio
description: Elimina una variable de Actions de un repositorio.
submit: Borrar variable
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
```

> [!danger] Escritura destructiva
> Los workflows que referencian `vars.NOMBRE` quedan con la variable vacía y pueden fallar. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
