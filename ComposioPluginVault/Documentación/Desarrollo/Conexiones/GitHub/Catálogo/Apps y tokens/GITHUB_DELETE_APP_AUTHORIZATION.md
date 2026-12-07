---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_APP_AUTHORIZATION"
nombre: "Revocar la autorización de una App"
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
  - "Revocar la autorización de una App"
---

# Revocar la autorización de una App

Tool `GITHUB_DELETE_APP_AUTHORIZATION` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_APP_AUTHORIZATION`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay App. Borra la concesión OAuth completa del usuario con la App, no solo un token: hay que volver a autorizar para recuperar el acceso.

Elimina la autorización de un usuario a una aplicación OAuth.

> [!info] Autenticación
> Exige autenticación **Basic** con el client ID y el client secret de la App, no un token de usuario. Sin esas credenciales la llamada responde 401.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_APP_AUTHORIZATION
label: Revocar la autorización de una App
description: Elimina la autorización de un usuario a una aplicación OAuth.
submit: Revocar autorización
result: notice
fields:
  - key: client_id
    label: "Client ID de la App"
    required: true
  - key: access_token
    label: "Token de la concesión"
    type: textarea
    required: true
```

> [!danger] Escritura destructiva
> Se revocan todos los tokens de esa concesión; el usuario tendrá que autorizar la App otra vez. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
