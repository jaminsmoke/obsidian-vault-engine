---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_SCOPED_ACCESS_TOKEN"
nombre: "Acotar un token de App"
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
  - "Acotar un token de App"
---

# Acotar un token de App

Tool `GITHUB_CREATE_A_SCOPED_ACCESS_TOKEN` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_SCOPED_ACCESS_TOKEN`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay App. Convierte un token de usuario de la App en uno limitado a repositorios y permisos; `permissions__*` y `repository_ids` van en `args`.

Crea un token de usuario de App limitado a ciertos repositorios y permisos.

> [!info] Autenticación
> Exige autenticación **Basic** con el client ID y el client secret de la App, no un token de usuario. Sin esas credenciales la llamada responde 401.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_SCOPED_ACCESS_TOKEN
label: Acotar un token de App
description: Crea un token de usuario de App limitado a ciertos repositorios y permisos.
submit: Acotar token
result: notice
fields:
  - key: client_id
    label: "Client ID de la App"
    required: true
  - key: access_token
    label: "Token de usuario de la App"
    type: textarea
    required: true
  - key: target_id
    label: "ID del destino"
    type: number
args:
  permissions__contents: read
  permissions__issues: write
```

> [!warning] Escritura
> Un token acotado hereda los permisos que le des y sigue siendo una credencial válida. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
