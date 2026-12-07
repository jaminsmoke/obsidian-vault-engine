---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_BLOB"
nombre: "Crear un blob"
familia: "Commits y git"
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
  - "Crear un blob"
---

# Crear un blob

Tool `GITHUB_CREATE_A_BLOB` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_BLOB`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo guarda contenido suelto en el almacén de git: no crea archivo ni rama hasta que un árbol y un commit lo referencien. `encoding` acepta `utf-8` o `base64`.

Guarda contenido en un objeto blob de git para usarlo después en un árbol o commit.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_BLOB
label: Crear un blob
description: Guarda contenido en un objeto blob de git para usarlo después en un árbol o commit.
submit: Crear blob
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: content
    label: "Contenido"
    type: textarea
    required: true
  - key: encoding
    label: "Codificación"
    type: select
    options:
      - utf-8
      - base64
    required: true
    default: "utf-8"
```

> [!warning] Escritura
> Escribe un objeto en el repositorio; queda huérfano si no se referencia. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
