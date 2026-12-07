---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_STATUS_CHECK_PROTECTION"
nombre: "Configurar la protección de checks"
familia: "Checks y estado"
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
  - "Configurar la protección de checks"
---

# Configurar la protección de checks

Tool `GITHUB_UPDATE_STATUS_CHECK_PROTECTION` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_STATUS_CHECK_PROTECTION`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `checks` y `contexts` van en `args`.

Activa la protección de checks de la rama y decide si exige rama actualizada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_STATUS_CHECK_PROTECTION
label: Configurar la protección de checks
description: Activa la protección de checks de la rama y decide si exige rama actualizada.
submit: Ejecutar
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
  - key: strict
    label: "Exigir rama actualizada"
    type: checkbox
    default: false
args:
  contexts: ["ci/build"]
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Con `strict` hay que actualizar la rama antes de fusionar, lo que puede bloquear PR abiertos.
