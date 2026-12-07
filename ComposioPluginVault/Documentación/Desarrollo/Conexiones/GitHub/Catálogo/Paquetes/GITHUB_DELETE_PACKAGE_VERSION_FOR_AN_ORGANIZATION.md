---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_PACKAGE_VERSION_FOR_AN_ORGANIZATION"
nombre: "Borrar una versión de paquete de una organización"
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
  - "Borrar una versión de paquete de una organización"
---

# Borrar una versión de paquete de una organización

Tool `GITHUB_DELETE_PACKAGE_VERSION_FOR_AN_ORGANIZATION` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_PACKAGE_VERSION_FOR_AN_ORGANIZATION`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `read:packages`. En paquetes con más de 5.000 descargas hace falta ser administrador de la organización.

Elimina una versión concreta de un paquete propiedad de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_PACKAGE_VERSION_FOR_AN_ORGANIZATION
label: Borrar una versión de paquete de una organización
description: Elimina una versión concreta de un paquete propiedad de la organización.
submit: Borrar versión
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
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
> Destructiva: la versión se borra para toda la organización y para quien la consuma. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
