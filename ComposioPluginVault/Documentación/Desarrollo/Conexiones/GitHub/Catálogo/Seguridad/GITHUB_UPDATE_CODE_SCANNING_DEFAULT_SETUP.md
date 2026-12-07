---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_CODE_SCANNING_DEFAULT_SETUP"
nombre: "Configurar code scanning por defecto"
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
  - "Configurar code scanning por defecto"
---
# Configurar code scanning por defecto

Tool `GITHUB_UPDATE_CODE_SCANNING_DEFAULT_SETUP` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_CODE_SCANNING_DEFAULT_SETUP`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `languages` es una lista y va en `args`; la configuración por defecto requiere que el repositorio tenga code scanning habilitado.

Activa o desactiva la configuración por defecto de code scanning, con lenguajes y query suite.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_CODE_SCANNING_DEFAULT_SETUP
label: "Configurar code scanning por defecto"
description: "Activa o desactiva la configuración por defecto de code scanning, con lenguajes y query suite."
submit: Ejecutar
result: notice
fields:
  - key: state
    label: "Estado"
    type: select
    required: true
    default: configured
    options:
      - "configured"
      - "not-configured"
  - key: query_suite
    label: "Query suite"
    type: select
    default: default
    options:
      - "default"
      - "extended"
  - key: threat_model
    label: "Modelo de amenaza"
    type: select
    default: remote
    options:
      - "remote"
      - "remote_and_local"
  - key: runner_type
    label: "Runner"
    type: select
    default: standard
    options:
      - "standard"
      - "labeled"
      - "not_set"
args:
  owner: "jaminsmoke"
  repo: "PersonalBar"
  languages:
    - javascript
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
