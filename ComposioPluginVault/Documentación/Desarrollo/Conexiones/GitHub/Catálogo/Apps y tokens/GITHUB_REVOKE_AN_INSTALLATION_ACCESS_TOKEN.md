---
tags:
  - composio
  - github-tool
slug: "GITHUB_REVOKE_AN_INSTALLATION_ACCESS_TOKEN"
nombre: "Revocar el token de instalación"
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
  - "Revocar el token de instalación"
---

# Revocar el token de instalación

Tool `GITHUB_REVOKE_AN_INSTALLATION_ACCESS_TOKEN` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REVOKE_AN_INSTALLATION_ACCESS_TOKEN`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `button` sin argumentos: la tool no acepta ninguno y el botón pide confirmación
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay instalación de App. No acepta argumentos: revoca el token de instalación con el que se llama, que deja de servir al instante.

Revoca el token de instalación actual de la App.

> [!info] Autenticación
> Requiere un **installation access token** de la App (`ghs_…`), que se obtiene firmando un JWT con la clave privada. El token del plugin no sirve.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: button
tool: GITHUB_REVOKE_AN_INSTALLATION_ACCESS_TOKEN
label: Revocar el token de instalación
description: Revoca el token de instalación actual de la App.
confirm: true
variant: primary
result: notice
```

> [!warning] Escritura
> Invalida el token de instalación en uso; hay que generar otro con un JWT para seguir llamando. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
