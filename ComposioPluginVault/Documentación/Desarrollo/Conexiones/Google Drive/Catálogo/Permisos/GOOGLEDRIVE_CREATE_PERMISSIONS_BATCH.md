---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_PERMISSIONS_BATCH"
toolkit: "googledrive"
nombre: "Create permissions batch"
familia: "Permisos"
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
  - "Create permissions batch"
---

# Create permissions batch

Tool `GOOGLEDRIVE_CREATE_PERMISSIONS_BATCH` · escritura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Verificada contra una carpeta y archivos de prueba el 7 de diciembre de 2026, borrados al terminar.

> [!note] Respuesta verificada
> {"results":[{"content_id":"response-request-1","error_message":null,"permission_id":null,"status_code":200,"success":true}],"total_failed":0,"total_requested":1,"total_successful":1}

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_PERMISSIONS_BATCH
label: "Create permissions batch"
description: "Creates multiple permissions for files or shared drives in a single batch request."
submit: Ejecutar
result: notice
fields:
```

## Ejemplo

```composio
type: button
tool: GOOGLEDRIVE_CREATE_PERMISSIONS_BATCH
label: "Ejecutar"
args:
  permissions: [{"file_id":"<file_id>","type":"anyone","role":"reader"}]
```
