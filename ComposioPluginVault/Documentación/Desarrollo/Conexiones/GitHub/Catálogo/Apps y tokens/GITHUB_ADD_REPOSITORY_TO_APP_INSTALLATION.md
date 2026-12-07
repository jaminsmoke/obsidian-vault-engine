---
tags:
  - composio
  - github-tool
slug: "GITHUB_ADD_REPOSITORY_TO_APP_INSTALLATION"
nombre: "Dar un repositorio a una instalación"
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
  - "Dar un repositorio a una instalación"
---

# Dar un repositorio a una instalación

Tool `GITHUB_ADD_REPOSITORY_TO_APP_INSTALLATION` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ADD_REPOSITORY_TO_APP_INSTALLATION`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: no hay App instalada. Hace falta ser administrador del repositorio y tener acceso a la instalación; los ids son numéricos.

Añade un repositorio al alcance de una instalación de App.

> [!info] Autenticación
> Esta tool la usa un **GitHub App**, no el token OAuth del usuario: hay que firmar un JWT (RS256, `iss` = client ID, `exp` a menos de 10 minutos) y cambiarlo por un installation token. El plugin guarda un OAuth token, así que la llamada responde 401/403 hasta configurar credenciales de App.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ADD_REPOSITORY_TO_APP_INSTALLATION
label: Dar un repositorio a una instalación
description: Añade un repositorio al alcance de una instalación de App.
submit: Añadir repositorio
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
> La App pasa a poder leer y escribir en ese repositorio según sus permisos. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
