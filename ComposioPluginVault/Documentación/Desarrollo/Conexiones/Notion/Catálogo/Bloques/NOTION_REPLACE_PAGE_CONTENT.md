---
tags:
  - composio
  - notion-tool
slug: "NOTION_REPLACE_PAGE_CONTENT"
toolkit: "notion"
nombre: "Replace page content (with backup)"
familia: "Bloques"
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
  - "Replace page content (with backup)"
---

# Replace page content (with backup)

Tool `NOTION_REPLACE_PAGE_CONTENT` · escritura · Bloques.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; el panel pide confirmación antes de ejecutar
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026. Argumentos que el formulario no cubre por ser estructurados: `new_children`.

> [!note] Respuesta verificada
> "appended_block_ids":["42f41ebe-623c-810a-942e-cd8a2bec426c"],"backup_page_id":null,"deleted_child_block_ids":["42f41ebe-623c-81f1-a9e8-f840ad992487",

## Formulario

```composio
type: form
tool: NOTION_REPLACE_PAGE_CONTENT
label: "Replace page content (with backup)"
description: "Replaces a page's child blocks by optionally backing up current content, archiving existing children, and appending new children in batches. The workflow is not atomic and failures can leave partial changes; backups o..."
submit: Ejecutar
result: notice
fields:
  - key: page_id
    label: "Page Id"
    required: true
    placeholder: "b55c9c91-384d-452b-81db-d1ef79372b75"
  - key: dry_run
    label: "Dry Run"
    type: checkbox
    default: false
  - key: create_backup
    label: "Create Backup"
    type: checkbox
    default: false
  - key: backup_title_suffix
    label: "Backup Title Suffix"
    default: "(backup)"
  - key: archive_existing_children
    label: "Archive Existing Children"
    type: checkbox
    default: true
```
