---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_USER_PACKAGE"
nombre: "Borrar un paquete de otro usuario"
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
  - "Borrar un paquete de otro usuario"
---

# Borrar un paquete de otro usuario

Tool `GITHUB_DELETE_USER_PACKAGE` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_USER_PACKAGE`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `read:packages`. Exige permisos de administración sobre el paquete; los públicos con más de 5.000 descargas pueden necesitar soporte de GitHub, y los errores 404 o 422 vuelven como mensaje.

Borra un paquete propiedad de otro usuario, con permisos de administración.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_USER_PACKAGE
label: Borrar un paquete de otro usuario
description: Borra un paquete propiedad de otro usuario, con permisos de administración.
submit: Borrar paquete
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
```

> [!danger] Escritura
> Destructiva: elimina un paquete ajeno, con todas sus versiones, y afecta a quien lo publica. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
