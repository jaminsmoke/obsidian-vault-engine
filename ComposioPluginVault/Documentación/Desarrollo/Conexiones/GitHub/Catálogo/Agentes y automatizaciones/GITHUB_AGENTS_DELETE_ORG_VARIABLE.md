---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_DELETE_ORG_VARIABLE"
nombre: "Borrar una variable de organización"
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
  - "Borrar una variable de organización"
---

# Borrar una variable de organización

Tool `GITHUB_AGENTS_DELETE_ORG_VARIABLE` · escritura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_DELETE_ORG_VARIABLE`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Es idempotente; los workflows de los repositorios con acceso pierden el valor.

Elimina una variable de Actions de una organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_AGENTS_DELETE_ORG_VARIABLE
label: Borrar una variable de organización
description: Elimina una variable de Actions de una organización.
submit: Borrar variable
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: name
    label: "Nombre"
    required: true
    default: "ENTORNO"
```

> [!danger] Escritura destructiva
> Rompe cualquier workflow de la organización que use `vars.NOMBRE`. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
