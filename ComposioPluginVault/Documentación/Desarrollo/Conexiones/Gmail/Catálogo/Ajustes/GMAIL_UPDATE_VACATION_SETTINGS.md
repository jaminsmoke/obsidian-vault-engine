---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_VACATION_SETTINGS"
toolkit: "gmail"
nombre: "Update Vacation Settings"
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
  - "Update Vacation Settings"
---

# Update Vacation Settings

Tool `GMAIL_UPDATE_VACATION_SETTINGS` · escritura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: 403 por falta de `gmail.settings.basic`. La lectura (`GET_VACATION_SETTINGS`) sí funciona.

> [!warning] Bloqueo de permisos
> 403 por falta de `gmail.settings.basic`. La lectura (`GET_VACATION_SETTINGS`) sí funciona.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_VACATION_SETTINGS
label: "Update Vacation Settings"
description: "Tool to update vacation responder settings for a Gmail user."
submit: Ejecutar
result: notice
fields:
  - key: userId
    label: "Usuario"
    default: "me"
```
