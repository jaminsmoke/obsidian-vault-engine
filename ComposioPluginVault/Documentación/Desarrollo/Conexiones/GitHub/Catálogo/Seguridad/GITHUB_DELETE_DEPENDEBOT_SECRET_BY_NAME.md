---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_DEPENDEBOT_SECRET_BY_NAME"
nombre: "Borrar secreto de Dependabot"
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
  - "Borrar secreto de Dependabot"
---
# Borrar secreto de Dependabot

Tool `GITHUB_DELETE_DEPENDEBOT_SECRET_BY_NAME` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_DEPENDEBOT_SECRET_BY_NAME`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El nombre debe coincidir exactamente; no hay listado en esta familia para comprobarlo antes.

Elimina un secreto de Dependabot del repositorio por su nombre.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_DEPENDEBOT_SECRET_BY_NAME
label: "Borrar secreto de Dependabot"
description: "Elimina un secreto de Dependabot del repositorio por su nombre."
submit: Ejecutar
result: notice
fields:
  - key: secret_name
    label: "Nombre"
    required: true
    default: DEPENDABOT_TOKEN
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Dependabot deja de poder usar ese secreto en las actualizaciones.
