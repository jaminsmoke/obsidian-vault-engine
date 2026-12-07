---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_GIST"
nombre: "Crear un gist"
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
  - "Crear un gist"
---

# Crear un gist

Tool `GITHUB_CREATE_A_GIST` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_GIST`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `files` es un objeto JSON con nombre de archivo y contenido; el formulario lo envía como texto, así que hay que escribir el JSON completo en el campo.

Crea un gist con uno o varios archivos de texto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_GIST
label: Crear un gist
description: Crea un gist con uno o varios archivos de texto.
submit: Crear gist
result: notice
fields:
  - key: files
    label: "Archivos (JSON)"
    type: textarea
    required: true
    default: '{"nota.md":{"content":"# Nota"}}'
  - key: description
    label: "Descripción"
  - key: public
    label: "Público"
    type: checkbox
    default: "false"
```

> [!warning] Escritura
> Publica contenido en la cuenta; si es público, cualquiera puede verlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
