---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_UPLOAD_RELEASE_ASSET"
nombre: "Subir un asset con id de release en texto"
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
  - "Subir un asset con id de release en texto"
---

# Subir un asset con id de release en texto

Tool `GITHUB_REPOS_UPLOAD_RELEASE_ASSET` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_UPLOAD_RELEASE_ASSET`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Es la misma operación que `UPLOAD_RELEASE_ASSET`, pero `release_id` viaja como texto. `asset` y `content_type` no se pueden escribir en el bloque y van en `args`.

Adjunta un archivo binario a una release usando el id como texto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPOS_UPLOAD_RELEASE_ASSET
label: Subir un asset con id de release en texto
description: Adjunta un archivo binario a una release usando el id como texto.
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
    required: true
  - key: name
    label: "Nombre del archivo"
args:
  content_type: application/zip
```

> [!warning] Escritura
> Publica un archivo descargable en la release. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
