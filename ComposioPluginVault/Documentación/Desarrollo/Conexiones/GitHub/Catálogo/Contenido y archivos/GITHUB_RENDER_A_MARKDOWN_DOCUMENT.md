---
tags:
  - composio
  - github-tool
slug: "GITHUB_RENDER_A_MARKDOWN_DOCUMENT"
nombre: "Renderizar un documento Markdown"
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
  - "Renderizar un documento Markdown"
---

# Renderizar un documento Markdown

Tool `GITHUB_RENDER_A_MARKDOWN_DOCUMENT` · escritura · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RENDER_A_MARKDOWN_DOCUMENT`
- **Familia**: Contenido y archivos
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas, aunque la operación no modifica nada en GitHub, solo devuelve HTML. En modo `gfm` hace falta `context` con `owner/repo` para resolver issues, PRs y menciones.

Convierte Markdown a HTML con el renderizador de GitHub, en modo `markdown` o `gfm`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RENDER_A_MARKDOWN_DOCUMENT
label: Renderizar un documento Markdown
description: Convierte Markdown a HTML con el renderizador de GitHub, en modo `markdown` o `gfm`.
submit: Renderizar
result: notice
fields:
  - key: text
    label: "Markdown"
    type: textarea
    required: true
  - key: mode
    label: "Modo"
    type: select
    options:
      - markdown
      - gfm
    required: true
    default: "markdown"
  - key: context
    label: "Contexto (owner/repo)"
```

> [!warning] Escritura
> No cambia el repositorio: devuelve el HTML renderizado. Se documenta con el mismo aviso porque la tool está marcada de escritura. No se ejecutó durante la documentación.
