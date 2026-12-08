---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_FIND_FOLDER"
toolkit: "googledrive"
nombre: "Find folder"
familia: "Carpetas"
tipo: "lectura"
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
  - "Find folder"
---

# Find folder

Tool `GOOGLEDRIVE_FIND_FOLDER` · lectura · Carpetas.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com/drive/my-drive","files":[{"capabilities":{"canAcceptOwnership":false,"canAccessViaGenAi":true,"canAddChildren":true,"canAddMyDriveParent":false,"canChangeCopyR

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_FIND_FOLDER
label: "Find folder"
description: "Finds one page of Google Drive folders by name and optional parent."
submit: Ejecutar
result: notice
fields:
  - key: starred
    label: "Starred"
    type: toggle
  - key: page_size
    label: "Page Size"
    type: number
    default: 100
  - key: name_exact
    label: "Name Exact"
    type: text
  - key: page_token
    label: "Page Token"
    type: text
  - key: name_contains
    label: "Name Contains"
    type: text
  - key: modified_after
    label: "Modified After"
    type: text
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_FIND_FOLDER
label: "Ejecutar"
args:
  folder_name: "Prueba Composio — Drive"
```
