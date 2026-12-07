---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_UPDATE_LANGUAGE_SETTINGS"
toolkit: "gmail"
nombre: "Update Language Settings"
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
  - "Update Language Settings"
---

# Update Language Settings

Tool `GMAIL_UPDATE_LANGUAGE_SETTINGS` · escritura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: 403 por falta de `gmail.settings.basic`. La lectura (`GET_LANGUAGE_SETTINGS`) sí funciona.

> [!warning] Bloqueo de permisos
> 403 por falta de `gmail.settings.basic`. La lectura (`GET_LANGUAGE_SETTINGS`) sí funciona.

## Formulario

```composio
type: form
tool: GMAIL_UPDATE_LANGUAGE_SETTINGS
label: "Update Language Settings"
description: "Tool to update the language settings for a Gmail user."
submit: Ejecutar
result: notice
fields:
  - key: display_language
    label: "Idioma"
    required: true
```
