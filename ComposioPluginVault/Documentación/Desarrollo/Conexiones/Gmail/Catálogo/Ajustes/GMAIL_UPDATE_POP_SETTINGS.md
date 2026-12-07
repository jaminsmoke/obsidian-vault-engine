---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_POP_SETTINGS"
toolkit: "gmail"
nombre: "Update POP settings"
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
  - "Update POP settings"
---

# Update POP settings

Tool `GMAIL_UPDATE_POP_SETTINGS` · escritura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: 403 por falta de `gmail.settings.basic`. La lectura (`SETTINGS_GET_POP`) sí funciona.

> [!warning] Bloqueo de permisos
> 403 por falta de `gmail.settings.basic`. La lectura (`SETTINGS_GET_POP`) sí funciona.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_POP_SETTINGS
label: "Update POP settings"
description: "Tool to update POP settings for a Gmail account."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
