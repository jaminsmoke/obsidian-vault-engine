---
tags:
  - composio
  - github-tool
slug: "GITHUB_RESTORE_PACKAGE_VERSION_FOR_AN_ORGANIZATION"
nombre: "Restaurar una versión de paquete de una organización"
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
  - "Restaurar una versión de paquete de una organización"
---

# Restaurar una versión de paquete de una organización

Tool `GITHUB_RESTORE_PACKAGE_VERSION_FOR_AN_ORGANIZATION` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RESTORE_PACKAGE_VERSION_FOR_AN_ORGANIZATION`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `read:packages`. Solo funciona si la versión se borró hace menos de 30 días.

Restaura una versión concreta de un paquete de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RESTORE_PACKAGE_VERSION_FOR_AN_ORGANIZATION
label: Restaurar una versión de paquete de una organización
description: Restaura una versión concreta de un paquete de la organización.
submit: Restaurar versión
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

> [!warning] Escritura
> Recupera una versión para toda la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
