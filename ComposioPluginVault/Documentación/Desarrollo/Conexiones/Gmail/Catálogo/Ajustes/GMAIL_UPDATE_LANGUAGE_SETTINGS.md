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

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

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
