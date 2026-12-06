---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_LIST_ALERTS_FOR_ORG"
nombre: "List secret scanning alerts for an organization"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Secret scanning (organización)"
---

# Alertas de secret scanning de la organización

Tool `GITHUB_SECRET_SCANNING_LIST_ALERTS_FOR_ORG` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_LIST_ALERTS_FOR_ORG`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: La organización no tiene alertas de secret scanning agregadas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Alertas de secret scanning de `SiberIA-Solutions`:

```composio
type: table
tool: GITHUB_SECRET_SCANNING_LIST_ALERTS_FOR_ORG
path: details
label: Alertas de secret scanning
limit: 10
empty: Sin alertas en la organización.
refresh: manual
columns:
  - label: Número
    path: number
  - label: Tipo de secreto
    path: secret_type
  - label: Estado
    path: state
args:
  org: SiberIA-Solutions
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_LIST_ALERTS_FOR_ORG
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: org
  label: Organización
  default: "SiberIA-Solutions"
  required: true
args:
  org: SiberIA-Solutions
```
