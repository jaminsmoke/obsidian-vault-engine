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
estado: "parcial"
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
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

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
