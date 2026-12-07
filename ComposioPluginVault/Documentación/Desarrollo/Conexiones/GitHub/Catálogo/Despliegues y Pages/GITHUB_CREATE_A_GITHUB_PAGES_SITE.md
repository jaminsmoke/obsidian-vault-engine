---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_GITHUB_PAGES_SITE"
nombre: "Crear un sitio de Pages"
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
  - "Crear un sitio de Pages"
---

# Crear un sitio de Pages

Tool `GITHUB_CREATE_A_GITHUB_PAGES_SITE` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_GITHUB_PAGES_SITE`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Con `legacy` se publica desde la rama; con `workflow` el sitio lo construye Actions.

Activa GitHub Pages en el repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_GITHUB_PAGES_SITE
label: Crear un sitio de Pages
description: Activa GitHub Pages en el repositorio.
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
  - key: build_type
    label: "Tipo de build"
    type: select
    default: legacy
    options:
      - "legacy"
      - "workflow"
  - key: source__branch
    label: "Rama de origen"
    default: gh-pages
  - key: source__path
    label: "Ruta de origen"
    default: /
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
