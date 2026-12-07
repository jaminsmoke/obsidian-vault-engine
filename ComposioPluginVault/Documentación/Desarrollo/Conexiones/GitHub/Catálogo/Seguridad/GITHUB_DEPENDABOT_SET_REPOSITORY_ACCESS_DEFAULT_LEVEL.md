---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDABOT_SET_REPOSITORY_ACCESS_DEFAULT_LEVEL"
nombre: "Acceso por defecto de Dependabot"
familia: "Seguridad"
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
  - "Acceso por defecto de Dependabot"
---
# Acceso por defecto de Dependabot

Tool `GITHUB_DEPENDABOT_SET_REPOSITORY_ACCESS_DEFAULT_LEVEL` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDABOT_SET_REPOSITORY_ACCESS_DEFAULT_LEVEL`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere administración de la organización; `default_level` solo admite `public` o `internal`.

Fija qué repositorios de la organización puede ver Dependabot por defecto.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DEPENDABOT_SET_REPOSITORY_ACCESS_DEFAULT_LEVEL
label: "Acceso por defecto de Dependabot"
description: "Fija qué repositorios de la organización puede ver Dependabot por defecto."
submit: Ejecutar
result: notice
fields:
  - key: default_level
    label: "Nivel por defecto"
    type: select
    required: true
    default: public
    options:
      - "public"
      - "internal"
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
