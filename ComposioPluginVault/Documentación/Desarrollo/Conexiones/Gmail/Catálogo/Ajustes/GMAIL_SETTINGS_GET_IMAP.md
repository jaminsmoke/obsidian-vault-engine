---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_SETTINGS_GET_IMAP"
toolkit: "gmail"
nombre: "Get IMAP Settings"
familia: "Ajustes"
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
  - "Get IMAP Settings"
---

# Get IMAP Settings

Tool `GMAIL_SETTINGS_GET_IMAP` · lectura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo ajustes; no prueba la conexión IMAP.

> [!note] Respuesta verificada
> Devuelve `{ "enabled": false, "autoExpunge": true, "expungeBehavior": "archive", "maxFolderSize": 0 }`.

## Formulario

```composio
type: form
tool: GMAIL_SETTINGS_GET_IMAP
label: "Get IMAP Settings"
description: "Retrieves the IMAP settings for a Gmail user account, including whether IMAP is enabled, auto-expunge behavior, expunge behavior, and maximum folder size."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
