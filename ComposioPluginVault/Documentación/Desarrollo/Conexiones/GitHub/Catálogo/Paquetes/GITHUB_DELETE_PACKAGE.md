---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_PACKAGE"
nombre: "Borrar un paquete del usuario"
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
  - "Borrar un paquete del usuario"
---

# Borrar un paquete del usuario

Tool `GITHUB_DELETE_PACKAGE` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_PACKAGE`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba y falta `read:packages` en el token. Los paquetes públicos con más de 5.000 descargas no se pueden borrar por API, y un 404 se devuelve como `success: false` en vez de lanzar error.

Borra un paquete completo propiedad de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_PACKAGE
label: Borrar un paquete del usuario
description: Borra un paquete completo propiedad de la cuenta autenticada.
submit: Borrar paquete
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
```

> [!danger] Escritura
> Destructiva: elimina el paquete con todas sus versiones. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
