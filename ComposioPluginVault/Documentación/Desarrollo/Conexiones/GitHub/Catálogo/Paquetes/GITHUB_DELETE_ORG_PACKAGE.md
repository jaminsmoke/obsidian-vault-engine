---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ORG_PACKAGE"
nombre: "Borrar un paquete de una organización"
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
  - "Borrar un paquete de una organización"
---

# Borrar un paquete de una organización

Tool `GITHUB_DELETE_ORG_PACKAGE` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ORG_PACKAGE`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y el token no tiene `read:packages`. Los paquetes públicos con más de 5.000 descargas no se pueden borrar, y los errores de autenticación, permiso o no encontrado llegan como mensaje de respuesta.

Borra un paquete completo propiedad de una organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ORG_PACKAGE
label: Borrar un paquete de una organización
description: Borra un paquete completo propiedad de una organización.
submit: Borrar paquete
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
```

> [!danger] Escritura
> Destructiva: elimina el paquete de la organización con todas sus versiones y rompe a quien lo consuma. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
