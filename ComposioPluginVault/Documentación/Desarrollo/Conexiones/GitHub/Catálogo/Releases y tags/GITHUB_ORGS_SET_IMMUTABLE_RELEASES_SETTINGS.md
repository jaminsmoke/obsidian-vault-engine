---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_SET_IMMUTABLE_RELEASES_SETTINGS"
nombre: "Configurar releases inmutables de la organización"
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
  - "Configurar releases inmutables de la organización"
---

# Configurar releases inmutables de la organización

Tool `GITHUB_ORGS_SET_IMMUTABLE_RELEASES_SETTINGS` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_SET_IMMUTABLE_RELEASES_SETTINGS`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. `enforced_repositories` acepta `all`, `none` o `selected`; con `selected` hay que enviar `selected_repository_ids` en `args` porque es una lista.

Define la política de releases inmutables de los repositorios de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ORGS_SET_IMMUTABLE_RELEASES_SETTINGS
label: Configurar releases inmutables de la organización
description: Define la política de releases inmutables de los repositorios de la organización.
submit: Guardar política
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: enforced_repositories
    label: "Aplicar a"
    type: select
    options:
      - all
      - none
      - selected
    required: true
    default: "none"
```

> [!warning] Escritura
> Con `all` impide editar releases publicadas en toda la organización. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
