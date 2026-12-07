---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_PACKAGE_VERSION"
nombre: "Borrar una versión de paquete por node ID"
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
  - "Borrar una versión de paquete por node ID"
---

# Borrar una versión de paquete por node ID

Tool `GITHUB_DELETE_PACKAGE_VERSION` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_PACKAGE_VERSION`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `read:packages`. Usa GraphQL y pide el **node ID** global de la versión (`package_version_id` como texto), no el id numérico de la API REST.

Elimina una versión de paquete concreta usando su node ID de GraphQL.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_PACKAGE_VERSION
label: Borrar una versión de paquete por node ID
description: Elimina una versión de paquete concreta usando su node ID de GraphQL.
submit: Borrar versión
result: notice
fields:
  - key: package_version_id
    label: "Node ID de la versión"
    required: true
```

> [!danger] Escritura
> Destructiva: la versión se borra sin vuelta atrás. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
