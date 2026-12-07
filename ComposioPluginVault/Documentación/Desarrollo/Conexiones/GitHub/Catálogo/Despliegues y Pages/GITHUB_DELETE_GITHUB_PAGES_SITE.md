---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_GITHUB_PAGES_SITE"
nombre: "Borrar el sitio de Pages"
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
  - "Borrar el sitio de Pages"
---

# Borrar el sitio de Pages

Tool `GITHUB_DELETE_GITHUB_PAGES_SITE` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_GITHUB_PAGES_SITE`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El sitio actual es https://jaminsmoke.github.io/PersonalBar/.

Desactiva y elimina el sitio de GitHub Pages del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_GITHUB_PAGES_SITE
label: Borrar el sitio de Pages
description: Desactiva y elimina el sitio de GitHub Pages del repositorio.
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
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> La URL del sitio deja de responder y hay que volver a crearlo.
