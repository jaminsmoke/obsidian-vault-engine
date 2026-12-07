---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_A_REPOSITORY_FROM_AN_APP_INSTALLATION"
nombre: "Quitar un repositorio de una instalación"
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
  - "Quitar un repositorio de una instalación"
---

# Quitar un repositorio de una instalación

Tool `GITHUB_REMOVE_A_REPOSITORY_FROM_AN_APP_INSTALLATION` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_A_REPOSITORY_FROM_AN_APP_INSTALLATION`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay App instalada. Es idempotente; la App pierde el acceso a ese repositorio pero conserva el resto de la instalación.

Retira un repositorio del alcance de una instalación de App.

> [!info] Autenticación
> Esta tool la usa un **GitHub App**, no el token OAuth del usuario: hay que firmar un JWT (RS256, `iss` = client ID, `exp` a menos de 10 minutos) y cambiarlo por un installation token. El plugin guarda un OAuth token, así que la llamada responde 401/403 hasta configurar credenciales de App.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REMOVE_A_REPOSITORY_FROM_AN_APP_INSTALLATION
label: Quitar un repositorio de una instalación
description: Retira un repositorio del alcance de una instalación de App.
submit: Quitar repositorio
result: notice
fields:
  - key: installation_id
    label: "ID de la instalación"
    type: number
    required: true
    default: "123456"
  - key: repository_id
    label: "ID del repositorio"
    type: number
    required: true
    default: "123456789"
```

> [!warning] Escritura
> Los flujos de la App sobre ese repositorio fallarán desde ese momento. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
