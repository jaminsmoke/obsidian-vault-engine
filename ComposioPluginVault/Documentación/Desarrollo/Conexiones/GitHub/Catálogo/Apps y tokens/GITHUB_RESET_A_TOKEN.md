---
tags:
  - composio
  - github-tool
slug: "GITHUB_RESET_A_TOKEN"
nombre: "Rotar un token OAuth"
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
  - "Rotar un token OAuth"
---

# Rotar un token OAuth

Tool `GITHUB_RESET_A_TOKEN` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RESET_A_TOKEN`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay OAuth App propia. Invalida el token enviado y devuelve uno nuevo; si falla la respuesta, el token viejo ya no sirve.

Invalida un token OAuth y genera uno nuevo para la misma App.

> [!info] Autenticación
> Exige autenticación **Basic** con el client ID y el client secret de la App, no un token de usuario. Sin esas credenciales la llamada responde 401.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RESET_A_TOKEN
label: Rotar un token OAuth
description: Invalida un token OAuth y genera uno nuevo para la misma App.
submit: Rotar token
result: notice
fields:
  - key: client_id
    label: "Client ID de la App"
    required: true
  - key: access_token
    label: "Token a rotar"
    type: textarea
    required: true
```

> [!warning] Escritura
> El token anterior deja de funcionar al instante; cualquier integración que lo use se rompe. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
