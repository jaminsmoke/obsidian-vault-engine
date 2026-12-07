---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_OR_UPDATE_GITHUB_PAGES_SITE"
nombre: "Actualizar el sitio de Pages"
familia: "Despliegues y Pages"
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
  - "Actualizar el sitio de Pages"
---

# Actualizar el sitio de Pages

Tool `GITHUB_CREATE_OR_UPDATE_GITHUB_PAGES_SITE` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_OR_UPDATE_GITHUB_PAGES_SITE`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Aquí los campos de origen van con guion bajo simple (`source_branch`), a diferencia de la creación, que usa doble guion bajo.

Cambia el origen del sitio, el dominio propio o el HTTPS obligatorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_OR_UPDATE_GITHUB_PAGES_SITE
label: Actualizar el sitio de Pages
description: Cambia el origen del sitio, el dominio propio o el HTTPS obligatorio.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: jaminsmoke
  - key: repo
    label: "Repositorio"
    required: true
    default: PersonalBar
  - key: cname
    label: "Dominio propio"
  - key: build_type
    label: "Tipo de build"
    type: select
    default: legacy
    options:
      - "legacy"
      - "workflow"
  - key: source_branch
    label: "Rama de origen"
    default: gh-pages
  - key: source_path
    label: "Ruta de origen"
    default: /
  - key: https_enforced
    label: "HTTPS obligatorio"
    type: checkbox
    default: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
