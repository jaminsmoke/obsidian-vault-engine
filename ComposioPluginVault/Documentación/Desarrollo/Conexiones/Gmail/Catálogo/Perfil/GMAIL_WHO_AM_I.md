---
tags:
  - composio
  - gmail-tool
slug: "GMAIL_WHO_AM_I"
toolkit: "gmail"
nombre: "Who Am I"
familia: "Perfil"
tipo: "lectura"
bloque_recomendado:
  - button
bloque_compatible:
  - button
  - actions
  - value
bloque_incompatible:
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Who Am I"
---

# Who Am I

Tool `GMAIL_WHO_AM_I` · lectura · Perfil.

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `button`, porque la tool no pide argumentos
- **Limitaciones**: la cuenta de Gmail no está conectada en Composio, así que la respuesta no se ha podido verificar. El bloque está construido desde el esquema real de la tool y los nombres de los campos se confirmarán al conectar.

## Formulario

```composio
type: button
tool: GMAIL_WHO_AM_I
label: "¿Quién soy?"
description: "Devuelve el correo y el nombre de la cuenta conectada."
result: notice
```
