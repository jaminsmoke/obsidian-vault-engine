---
tags:
  - composio
  - google-drive-tool
slug: "GOOGLEDRIVE_CREATE_PERMISSION"
toolkit: "googledrive"
nombre: "Create permission"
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
estado: "parcial"
aliases:
  - "Create permission"
---

# Create permission

Tool `GOOGLEDRIVE_CREATE_PERMISSION` · escritura · Permisos.

Parte de [[Google Drive]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: escritura; requiere el permiso global de acciones de escritura
- **Limitaciones**: Sin verificar contra el Drive conectado: la ficha sale del esquema, falta ejecutarla. Los argumentos con objetos o arrays (`file`, `parents`, `permissions`) no caben en el formulario.

## Formulario

```composio
type: form
tool: GOOGLEDRIVE_CREATE_PERMISSION
label: "Create permission"
description: "Tool to create a permission for a file or shared drive."
submit: Ejecutar
result: notice
fields:
  - key: role
    label: "Role"
    type: select
    options:
      - owner
      - organizer
      - fileOrganizer
      - writer
      - commenter
      - reader
    required: true
  - key: type
    label: "Type"
    type: select
    options:
      - user
      - group
      - domain
      - anyone
    required: true
  - key: file_id
    label: "File Id"
    type: text
    required: true
  - key: domain
    label: "Domain"
    type: text
  - key: email_address
    label: "Email Address"
    type: text
  - key: email_message
    label: "Email Message"
    type: text
```
