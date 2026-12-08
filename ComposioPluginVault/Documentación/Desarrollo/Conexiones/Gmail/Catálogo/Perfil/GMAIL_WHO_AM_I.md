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
estado: "completado"
verificado: true
aliases:
  - "Who Am I"
---

# Who Am I

Tool `GMAIL_WHO_AM_I` · lectura · Perfil.

Parte de [[Gmail]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `button`, porque la tool no pide argumentos
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Es el perfil OAuth, no el buzón: para el buzón usa `GMAIL_GET_PROFILE`.

> [!note] Respuesta verificada
> Devuelve `{ "display_name": "usuario-02@example.com", "data": { "email": "usuario-02@example.com", "name": "jamin smoke", "sub": "1032…6344" } }`.

## Formulario

```composio
type: button
tool: GMAIL_WHO_AM_I
label: "¿Quién soy?"
description: "Devuelve el correo y el nombre de la cuenta conectada."
result: notice
```
