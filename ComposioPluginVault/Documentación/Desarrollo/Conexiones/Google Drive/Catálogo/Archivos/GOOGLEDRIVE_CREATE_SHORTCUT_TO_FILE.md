---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_SHORTCUT_TO_FILE"
toolkit: "googledrive"
nombre: "Create shortcut to file/folder"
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
  - "Create shortcut to file/folder"
---

# Create shortcut to file/folder

Tool `GOOGLEDRIVE_CREATE_SHORTCUT_TO_FILE` · escritura · Archivos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"capabilities":{"canAcceptOwnership":false,"canAccessViaGenAi":true,"canAddChildren":false,"canAddMyDriveParent":false,"canChangeCopyRequiresWriterPermission":true,"canChangeItemDownloadRestriction":

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_SHORTCUT_TO_FILE
label: "Create shortcut to file/folder"
description: "Tool to create a shortcut to a file or folder in Google Drive."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Name"
    type: text
    required: true
  - key: target_id
    label: "Target Id"
    type: text
    required: true
  - key: includeLabels
    label: "Include Labels"
    type: text
  - key: supportsAllDrives
    label: "Supports All Drives"
    type: toggle
  - key: keepRevisionForever
    label: "Keep Revision Forever"
    type: toggle
  - key: ignoreDefaultVisibility
    label: "Ignore Default Visibility"
    type: toggle
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_CREATE_SHORTCUT_TO_FILE
label: "Ejecutar"
args:
  name: "prueba-acceso"
  target_id: "<file_id>"
```
