---
tags:
  - composio
  - google-slides-tool
slug: "GOOGLESLIDES_CREATE_SLIDES_MARKDOWN"
toolkit: "googleslides"
nombre: "Create slides from markdown"
familia: "Contenido"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Create slides from markdown"
---

# Create slides from markdown

Tool `GOOGLESLIDES_CREATE_SLIDES_MARKDOWN` · escritura · Contenido.

Parte de [[Google Slides]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con presentaciones de prueba el 7 de diciembre de 2026, borradas al terminar. Devuelve `presentation_id` y `slide_count`; el `---` separa diapositivas.

> [!note] Respuesta verificada
> {"composio_execution_message":null,"presentation_id":"<presentation_id>","slide_count":2}

## Formulario

```composio
type: form
tool: GOOGLESLIDES_CREATE_SLIDES_MARKDOWN
label: "Create slides from markdown"
description: "Creates a new Google Slides presentation from Markdown, splitting content into slides at '---' separators and selecting layouts based on content structure."
submit: Ejecutar
result: notice
fields:
  - key: title
    label: "Title"
    type: text
    required: true
  - key: markdown_text
    label: "Markdown Text"
    type: textarea
    required: true
```

## Ejemplo

```composio
type: button
tool: GOOGLESLIDES_CREATE_SLIDES_MARKDOWN
label: "Ejecutar"
args:
  title: "Prueba Composio — Markdown"
  markdown_text: "# Prueba\n\nUna diapositiva de prueba.\n\n---\n\n## Segunda\n\n- Punto uno\n- Punto dos"
```
