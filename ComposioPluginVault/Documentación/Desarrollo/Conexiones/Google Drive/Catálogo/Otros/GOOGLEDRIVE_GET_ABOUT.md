---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_GET_ABOUT"
toolkit: "googledrive"
nombre: "Get about"
familia: "Otros"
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
  - "Get about"
---

# Get about

Tool `GOOGLEDRIVE_GET_ABOUT` · lectura · Otros.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"display_url":"https://drive.google.com","link_label":"View Google Drive","storageQuota":{"limit":"16106127360","usage":"1762862122","usageInDrive":"1480998018","usageInDriveTrash":"12798"},"user":{"

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_GET_ABOUT
label: "Get about"
description: "Tool to retrieve information about the user, the user's Drive, and system capabilities."
submit: Ejecutar
result: notice
fields:
  - key: fields
    label: "Fields"
    type: text
    default: "*"
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_GET_ABOUT
label: "Ejecutar"
args:
  fields: "user,storageQuota"
```
