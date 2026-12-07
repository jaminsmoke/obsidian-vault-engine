---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_PACKAGE_VERSION_FOR_A_USER"
nombre: "Borrar una versión de paquete de un usuario"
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
  - "Borrar una versión de paquete de un usuario"
---

# Borrar una versión de paquete de un usuario

Tool `GITHUB_DELETE_PACKAGE_VERSION_FOR_A_USER` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_PACKAGE_VERSION_FOR_A_USER`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `read:packages`. La respuesta indica si el borrado funcionó; los errores de autenticación, permiso y no encontrado vuelven como resultado fallido en vez de excepción.

Elimina una versión concreta de un paquete propiedad de otro usuario.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_PACKAGE_VERSION_FOR_A_USER
label: Borrar una versión de paquete de un usuario
description: Elimina una versión concreta de un paquete propiedad de otro usuario.
submit: Borrar versión
result: notice
fields:
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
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
> Destructiva: afecta al paquete de otra persona y rompe instalaciones que usen esa versión. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
