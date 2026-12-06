---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CODE_SCANNING_DEFAULT_SETUP"
nombre: "Get a code scanning default setup configuration"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Code scanning por defecto"
---

# Configuración por defecto de code scanning

Tool `GITHUB_GET_CODE_SCANNING_DEFAULT_SETUP` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CODE_SCANNING_DEFAULT_SETUP`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Devuelve `state: not-configured` cuando el repositorio no usa la configuración por defecto; `languages` es un array y se lee mejor con un bloque `value` de tipo lista.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Configuración por defecto de `jaminsmoke/PersonalBar`:

```composio
type: fields
tool: GITHUB_GET_CODE_SCANNING_DEFAULT_SETUP
label: Code scanning por defecto
refresh: manual
props:
  - path: state
    label: Estado
  - path: query_suite
    label: Consultas
  - path: threat_model
    label: Modelo de amenazas
  - path: runner_type
    label: Runner
args:
  owner: jaminsmoke
  repo: PersonalBar
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_CODE_SCANNING_DEFAULT_SETUP
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: "jaminsmoke"
  required: true
- key: repo
  label: Repositorio
  default: "PersonalBar"
  required: true
args:
  owner: jaminsmoke
  repo: PersonalBar
```
