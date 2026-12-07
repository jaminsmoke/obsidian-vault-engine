---
tags:
  - composio
  - github-tool
slug: "GITHUB_REREQUEST_A_CHECK_SUITE"
nombre: "Relanzar una suite de comprobaciones"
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
  - "Relanzar una suite de comprobaciones"
---

# Relanzar una suite de comprobaciones

Tool `GITHUB_REREQUEST_A_CHECK_SUITE` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REREQUEST_A_CHECK_SUITE`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. La API de comprobaciones exige un token de GitHub App: con el token de usuario de la conexión responde 403, así que solo se documenta el formulario.

Pide de nuevo todas las comprobaciones de una suite.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REREQUEST_A_CHECK_SUITE
label: Relanzar una suite de comprobaciones
description: Pide de nuevo todas las comprobaciones de una suite.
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
  - key: check_suite_id
    label: "Id de la suite"
    type: number
    required: true
    default: 88890746213
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
