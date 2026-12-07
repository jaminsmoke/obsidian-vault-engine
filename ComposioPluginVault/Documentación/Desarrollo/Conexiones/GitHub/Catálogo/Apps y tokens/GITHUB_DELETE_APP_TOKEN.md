---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_APP_TOKEN"
nombre: "Revocar un token de App"
familia: "Apps y tokens"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Revocar un token de App"
---

# Revocar un token de App

Tool `GITHUB_DELETE_APP_TOKEN` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_APP_TOKEN`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay App. Revoca un token OAuth emitido por la App; para identificar la concesión hay que autenticarse como la App, no como el usuario.

Revoca un token de acceso emitido por una OAuth App o GitHub App.

> [!info] Autenticación
> Exige autenticación **Basic** con el client ID y el client secret de la App, no un token de usuario. Sin esas credenciales la llamada responde 401.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_APP_TOKEN
label: Revocar un token de App
description: Revoca un token de acceso emitido por una OAuth App o GitHub App.
submit: Revocar token
result: notice
fields:
  - key: client_id
    label: "Client ID de la App"
    required: true
  - key: access_token
    label: "Token a revocar"
    type: textarea
    required: true
```

> [!danger] Escritura destructiva
> El token deja de valer de inmediato y la integración que lo use pierde el acceso. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
