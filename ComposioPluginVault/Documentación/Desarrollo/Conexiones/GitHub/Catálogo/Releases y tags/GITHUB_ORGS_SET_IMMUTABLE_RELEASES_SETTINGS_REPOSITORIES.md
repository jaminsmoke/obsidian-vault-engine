---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_SET_IMMUTABLE_RELEASES_SETTINGS_REPOSITORIES"
nombre: "Elegir repositorios con releases inmutables"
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
  - "Elegir repositorios con releases inmutables"
---

# Elegir repositorios con releases inmutables

Tool `GITHUB_ORGS_SET_IMMUTABLE_RELEASES_SETTINGS_REPOSITORIES` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_SET_IMMUTABLE_RELEASES_SETTINGS_REPOSITORIES`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. Reemplaza la lista completa de repositorios seleccionados, que va en `selected_repository_ids` dentro de `args`; la política debe estar en `selected`.

Reemplaza los repositorios de la organización sujetos a releases inmutables.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_SET_IMMUTABLE_RELEASES_SETTINGS_REPOSITORIES
label: Elegir repositorios con releases inmutables
description: Reemplaza los repositorios de la organización sujetos a releases inmutables.
submit: Guardar selección
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
args:
  selected_repository_ids:
    - 123456789
```

> [!warning] Escritura
> Cambia qué repositorios quedan protegidos; los que salgan de la lista podrán alterar sus releases. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
