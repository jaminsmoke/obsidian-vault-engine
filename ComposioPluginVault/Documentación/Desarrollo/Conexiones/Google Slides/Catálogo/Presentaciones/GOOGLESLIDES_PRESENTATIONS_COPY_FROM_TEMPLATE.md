---
tags:
  - composio
  - google-slides-tool
slug: "GOOGLESLIDES_PRESENTATIONS_COPY_FROM_TEMPLATE"
toolkit: "googleslides"
nombre: "Copy google slides from template"
familia: "Presentaciones"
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
  - "Copy google slides from template"
---

# Copy google slides from template

Tool `GOOGLESLIDES_PRESENTATIONS_COPY_FROM_TEMPLATE` · escritura · Presentaciones.

Parte de [[Google Slides]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada con presentaciones de prueba el 7 de diciembre de 2026, borradas al terminar. El id de la copia va en `drive_file_id`, no en `presentationId`.

> [!note] Respuesta verificada
> {"drive_file_id":"<presentation_id>","mime_type":"application/vnd.google-apps.presentation","name":"Prueba Composio — Copia","presentation_id":"<presentation_id>"Copy google slides from template"
description: "Tool to create a new Google Slides presentation by duplicating an existing template deck via Drive file copy."
submit: Ejecutar
result: notice
fields:
  - key: template_presentation_id
    label: "Template Presentation Id"
    type: text
    required: true
  - key: new_title
    label: "New Title"
    type: text
  - key: parent_folder_id
    label: "Parent Folder Id"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLESLIDES_PRESENTATIONS_COPY_FROM_TEMPLATE
label: "Ejecutar"
args:
  template_presentation_id: "<presentation_id>"
  new_title: "Prueba Composio — Copia"
```
