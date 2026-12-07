---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_INFERENCE_EMBEDDINGS"
nombre: "Crear embeddings de texto"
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
  - "Crear embeddings de texto"
---

# Crear embeddings de texto

Tool `GITHUB_CREATE_INFERENCE_EMBEDDINGS` · escritura · IA e inferencia.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_INFERENCE_EMBEDDINGS`
- **Familia**: IA e inferencia
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y la cuenta no tiene acceso a GitHub Models. `input` va en `args` porque el esquema lo admite como texto o lista; el formulario solo edita el modelo.

Convierte texto en vectores con la API de embeddings de GitHub Models.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_INFERENCE_EMBEDDINGS
label: Crear embeddings de texto
description: Convierte texto en vectores con la API de embeddings de GitHub Models.
submit: Calcular embeddings
result: notice
fields:
  - key: model
    label: "Modelo"
    required: true
    default: "text-embedding-3-small"
args:
  input: "Obsidian, Composio y GitHub en una sola nota."
```

> [!warning] Escritura
> Envía el texto a un modelo externo y consume cuota de GitHub Models. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
