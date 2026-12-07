---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_IMAP_SETTINGS"
toolkit: "gmail"
nombre: "Update IMAP settings"
familia: "Ajustes"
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
  - "Update IMAP settings"
---

# Update IMAP settings

Tool `GMAIL_UPDATE_IMAP_SETTINGS` · escritura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: 403: la conexión no tiene el scope `gmail.settings.basic`. La lectura (`SETTINGS_GET_IMAP`) sí funciona.

> [!warning] Bloqueo de permisos
> 403: la conexión no tiene el scope `gmail.settings.basic`. La lectura (`SETTINGS_GET_IMAP`) sí funciona.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_IMAP_SETTINGS
label: "Update IMAP settings"
description: "Tool to update IMAP settings for a Gmail account."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
