---
tags:
  - composio
  - github-tool
slug: "GITHUB_RESTORE_A_PACKAGE_VERSION_FOR_THE_AUTHENTICATED_USER"
nombre: "Restaurar una versión de paquete del usuario"
familia: "Paquetes"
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
  - "Restaurar una versión de paquete del usuario"
---

# Restaurar una versión de paquete del usuario

Tool `GITHUB_RESTORE_A_PACKAGE_VERSION_FOR_THE_AUTHENTICATED_USER` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RESTORE_A_PACKAGE_VERSION_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `read:packages`. Solo aplica a versiones borradas por la cuenta en los últimos 30 días.

Restaura una versión concreta de un paquete borrada por la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RESTORE_A_PACKAGE_VERSION_FOR_THE_AUTHENTICATED_USER
label: Restaurar una versión de paquete del usuario
description: Restaura una versión concreta de un paquete borrada por la cuenta autenticada.
submit: Restaurar versión
result: notice
fields:
  - key: package_type
    label: "Tipo de paquete"
    type: select
    options:
      - npm
      - maven
      - rubygems
      - docker
      - nuget
      - container
    required: true
    default: "npm"
  - key: package_name
    label: "Paquete"
    required: true
  - key: package_version_id
    label: "ID de versión"
    type: number
    required: true
```

> [!warning] Escritura
> Recupera una versión borrada y la vuelve a publicar para descarga. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
