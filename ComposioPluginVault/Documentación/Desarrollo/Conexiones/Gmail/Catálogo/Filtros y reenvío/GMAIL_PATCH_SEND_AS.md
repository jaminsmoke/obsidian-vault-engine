---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_PATCH_SEND_AS"
toolkit: "gmail"
nombre: "Patch send-as alias"
familia: "Filtros y reenvío"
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
  - "Patch send-as alias"
---

# Patch send-as alias

Tool `GMAIL_PATCH_SEND_AS` · escritura · Filtros y reenvío.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: escritura, pero la conexión no tiene el permiso necesario
- **Limitaciones**: 403 por falta de `gmail.settings.basic`; además exige al menos un campo con valor.

> [!warning] Bloqueo de permisos
> 403 por falta de `gmail.settings.basic`; además exige al menos un campo con valor.

## Formulario

```composio
type: form
tool: GMAIL_PATCH_SEND_AS
label: "Patch send-as alias"
description: "Patches a Gmail send-as alias, including its display name, reply-to address, signature, default status, or SMTP configuration."
submit: Ejecutar
result: notice
fields:
  - key: send_as_email
    label: "Alias de envío"
    required: true
```
