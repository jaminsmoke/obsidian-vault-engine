---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_INFERENCE_CHAT_COMPLETIONS"
nombre: "Crear una respuesta de chat"
familia: "IA e inferencia"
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
  - "Crear una respuesta de chat"
---

# Crear una respuesta de chat

Tool `GITHUB_CREATE_INFERENCE_CHAT_COMPLETIONS` · escritura · IA e inferencia.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_INFERENCE_CHAT_COMPLETIONS`
- **Familia**: IA e inferencia
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y la cuenta no tiene acceso a GitHub Models. `messages` y `max_tokens` van en `args` porque son una lista de mensajes y un número; el formulario solo edita el modelo.

Genera una respuesta de chat con la API de inferencia de GitHub Models.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_INFERENCE_CHAT_COMPLETIONS
label: Crear una respuesta de chat
description: Genera una respuesta de chat con la API de inferencia de GitHub Models.
submit: Generar respuesta
result: notice
fields:
  - key: model
    label: "Modelo"
    required: true
    default: "gpt-4o"
args:
  messages:
    - role: user
      content: "Resume este repositorio en una frase."
  max_tokens: 128
```

> [!warning] Escritura
> Consume cuota de GitHub Models y envía el texto a un modelo externo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
