---
tags:
  - composio
  - github-tool
slug: "GITHUB_RENDER_MARKDOWN_RAW"
nombre: "Renderizar Markdown sin contexto"
familia: "Contenido y archivos"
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
  - "Renderizar Markdown sin contexto"
---

# Renderizar Markdown sin contexto

Tool `GITHUB_RENDER_MARKDOWN_RAW` · escritura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RENDER_MARKDOWN_RAW`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas, aunque no tiene efectos secundarios. A diferencia de la variante con contexto, no resuelve referencias a issues, PRs ni menciones.

Convierte Markdown plano a HTML sin funciones específicas de GitHub.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RENDER_MARKDOWN_RAW
label: Renderizar Markdown sin contexto
description: Convierte Markdown plano a HTML sin funciones específicas de GitHub.
submit: Renderizar
result: notice
fields:
  - key: markdown_content
    label: "Markdown"
    type: textarea
    required: true
```

> [!warning] Escritura
> Solo devuelve HTML, sin tocar el repositorio. Se documenta con aviso porque la tool está marcada de escritura. No se ejecutó durante la documentación.
