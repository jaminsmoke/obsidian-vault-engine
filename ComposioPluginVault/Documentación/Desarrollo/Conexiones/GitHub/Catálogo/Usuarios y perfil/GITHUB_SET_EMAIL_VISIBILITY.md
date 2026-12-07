---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_EMAIL_VISIBILITY"
nombre: "Cambiar la visibilidad del correo"
familia: "Usuarios y perfil"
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
  - "Cambiar la visibilidad del correo"
---

# Cambiar la visibilidad del correo

Tool `GITHUB_SET_EMAIL_VISIBILITY` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_EMAIL_VISIBILITY`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo afecta al correo público del perfil; `private` lo oculta sin borrarlo.

Decide si el correo del perfil se muestra públicamente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SET_EMAIL_VISIBILITY
label: Cambiar la visibilidad del correo
description: Decide si el correo del perfil se muestra públicamente.
submit: Guardar visibilidad
result: notice
fields:
  - key: visibility
    label: "Visibilidad"
    type: select
    options:
      - public
      - private
    required: true
    default: "private"
```

> [!warning] Escritura
> Publicar el correo lo expone a rastreadores y spam. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
