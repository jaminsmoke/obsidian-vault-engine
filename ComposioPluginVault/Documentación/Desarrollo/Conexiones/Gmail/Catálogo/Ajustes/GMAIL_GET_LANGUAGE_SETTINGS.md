---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_GET_LANGUAGE_SETTINGS"
toolkit: "gmail"
nombre: "Get Language Settings"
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
  - "Get Language Settings"
---

# Get Language Settings

Tool `GMAIL_GET_LANGUAGE_SETTINGS` · lectura · Ajustes.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo el idioma de la interfaz, no el de los mensajes.

> [!note] Respuesta verificada
> Devuelve `{ "displayLanguage": "es" }`.

## Formulario

```composio
type: form
tool: GMAIL_GET_LANGUAGE_SETTINGS
label: "Get Language Settings"
description: "Tool to retrieve the language settings for a Gmail user."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "Usuario"
    default: "me"
```
