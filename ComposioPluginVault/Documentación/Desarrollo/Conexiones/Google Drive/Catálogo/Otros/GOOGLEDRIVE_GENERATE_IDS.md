---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GENERATE_IDS"
toolkit: "googledrive"
nombre: "Generate file ids"
familia: "Otros"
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
  - "Generate file ids"
---

# Generate file ids

Tool `GOOGLEDRIVE_GENERATE_IDS` · escritura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com","ids":["<file_id>","<file_id>"],"kind":"drive#generatedIds","link_label":"Open Google Drive","space":"drive"}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GENERATE_IDS
label: "Generate file ids"
description: "Generates a set of file IDs which can be provided in create or copy requests."
submit: Ejecutar
result: notice
fields:
  - key: type
    label: "Type"
    type: text
  - key: count
    label: "Count"
    type: number
  - key: space
    label: "Space"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GENERATE_IDS
label: "Ejecutar"
args:
  count: 2
  type: "files"
```
