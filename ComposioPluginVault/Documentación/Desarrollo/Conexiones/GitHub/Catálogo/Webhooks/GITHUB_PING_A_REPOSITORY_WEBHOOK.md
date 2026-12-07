---
tags:
  - composio
  - github-tool
slug: "GITHUB_PING_A_REPOSITORY_WEBHOOK"
nombre: "Hacer ping a un webhook de repositorio"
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
  - "Hacer ping a un webhook de repositorio"
---

# Hacer ping a un webhook de repositorio

Tool `GITHUB_PING_A_REPOSITORY_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PING_A_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Envía un evento `ping` real a la URL configurada; un 204 confirma que GitHub encoló la entrega, no que el destino la procesara. Usa el webhook real 719668938 de `PersonalBar`.

Envía un evento de prueba a un webhook de repositorio para comprobar que responde.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PING_A_REPOSITORY_WEBHOOK
label: Hacer ping a un webhook de repositorio
description: Envía un evento de prueba a un webhook de repositorio para comprobar que responde.
submit: Enviar ping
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
> Genera tráfico real hacia una URL externa con la firma del webhook. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
