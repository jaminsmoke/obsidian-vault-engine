---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_A_PACKAGE_VERSION_FOR_THE_AUTHENTICATED_USER"
nombre: "Borrar una versión de paquete del usuario"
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
  - "Borrar una versión de paquete del usuario"
---

# Borrar una versión de paquete del usuario

Tool `GITHUB_DELETE_A_PACKAGE_VERSION_FOR_THE_AUTHENTICATED_USER` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_A_PACKAGE_VERSION_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba y el token no tiene `read:packages`, así que la llamada fallaría igual que las lecturas de la familia. `package_version_id` es el id numérico que devuelve la lista de versiones, no la etiqueta (`1.2.3`).

Elimina una versión concreta de un paquete propiedad de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_A_PACKAGE_VERSION_FOR_THE_AUTHENTICATED_USER
label: Borrar una versión de paquete del usuario
description: Elimina una versión concreta de un paquete propiedad de la cuenta autenticada.
submit: Borrar versión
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

> [!danger] Escritura
> Destructiva: la versión desaparece de GitHub Packages y su descarga deja de funcionar. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
