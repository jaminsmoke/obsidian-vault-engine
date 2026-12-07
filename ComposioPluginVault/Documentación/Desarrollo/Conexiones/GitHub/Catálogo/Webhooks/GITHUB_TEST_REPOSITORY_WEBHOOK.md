---
tags:
  - composio
  - github-tool
slug: "GITHUB_TEST_REPOSITORY_WEBHOOK"
nombre: "Probar un webhook de repositorio"
familia: "Webhooks"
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
  - "Probar un webhook de repositorio"
---

# Probar un webhook de repositorio

Tool `GITHUB_TEST_REPOSITORY_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_TEST_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo entrega el evento si el webhook está suscrito a `push`; si no, devuelve 204 sin enviar nada. Usa el webhook real 719668938 de `PersonalBar`, que sí escucha `push`.

Lanza un evento de push simulado para probar un webhook de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_TEST_REPOSITORY_WEBHOOK
label: Probar un webhook de repositorio
description: Lanza un evento de push simulado para probar un webhook de repositorio.
submit: Probar webhook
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
  - key: hook_id
    label: "ID del webhook"
    type: number
    required: true
    default: 719668938
```

> [!warning] Escritura
> Simula un push y envía tráfico real al destino; no crea ni modifica el webhook. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
