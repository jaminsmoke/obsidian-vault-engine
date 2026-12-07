---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_CHECK_RUN"
nombre: "Crear una comprobación"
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
  - "Crear una comprobación"
---

# Crear una comprobación

Tool `GITHUB_CREATE_A_CHECK_RUN` · escritura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_CHECK_RUN`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. La API de comprobaciones exige un token de GitHub App: con el token de usuario de la conexión responde 403, así que solo se documenta el formulario.

Registra una comprobación sobre un commit, con su estado, conclusión y salida.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_CHECK_RUN
label: Crear una comprobación
description: Registra una comprobación sobre un commit, con su estado, conclusión y salida.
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
  - key: name
    label: "Nombre"
    required: true
    default: "build"
  - key: head_sha
    label: "Commit"
    required: true
    default: "aeed19e379a1369569a52e74471f00bbef605950"
  - key: status
    label: "Estado"
    type: select
    default: "completed"
    options:
      - "queued"
      - "in_progress"
      - "completed"
  - key: conclusion
    label: "Conclusión"
    type: select
    default: "success"
    options:
      - "action_required"
      - "cancelled"
      - "failure"
      - "neutral"
      - "success"
      - "skipped"
      - "stale"
      - "timed_out"
  - key: output__title
    label: "Título de la salida"
  - key: output__summary
    label: "Resumen"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
