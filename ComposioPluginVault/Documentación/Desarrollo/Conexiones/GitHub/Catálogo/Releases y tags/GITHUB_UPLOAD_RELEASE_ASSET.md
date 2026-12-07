---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPLOAD_RELEASE_ASSET"
nombre: "Subir un asset a una release"
familia: "Releases y tags"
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
  - "Subir un asset a una release"
---

# Subir un asset a una release

Tool `GITHUB_UPLOAD_RELEASE_ASSET` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPLOAD_RELEASE_ASSET`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. El archivo viaja en `asset` y el MIME en `content_type`, objetos que el bloque no puede representar: hay que pasarlos por `args` desde el panel. `release_id` es numérico y no admite duplicados de nombre.

Adjunta un archivo binario a una release existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPLOAD_RELEASE_ASSET
label: Subir un asset a una release
description: Adjunta un archivo binario a una release existente.
submit: Subir asset
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: release_id
    label: "ID de release"
    type: number
    required: true
  - key: label
    label: "Etiqueta"
args:
  content_type: application/zip
```

> [!warning] Escritura
> Publica un archivo descargable en la release; si el nombre ya existe, la subida falla. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
