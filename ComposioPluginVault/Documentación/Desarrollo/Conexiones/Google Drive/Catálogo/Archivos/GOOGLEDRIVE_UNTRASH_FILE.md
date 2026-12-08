---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_UNTRASH_FILE"
toolkit: "googledrive"
nombre: "Untrash file"
familia: "Archivos"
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
  - "Untrash file"
---

# Untrash file

Tool `GOOGLEDRIVE_UNTRASH_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"alternateLink":"https://drive.google.com/file/d/<file_id>/view?usp=drivesdk","appDataContents":false,"capabilities":{"canCopy":true,"canEdit":true},"copyRequiresWriterPermiss

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_UNTRASH_FILE
label: "Untrash file"
description: "Restore a file from Google Drive trash."
submit: Ejecutar
result: notice
fields:
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_UNTRASH_FILE
label: "Ejecutar"
args:
  file_id: "<file_id>"
```
