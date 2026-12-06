---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_AN_ORGANIZATION"
nombre: "List code scanning alerts for an organization"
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
  - "Code scanning (organización)"
---

# Alertas de code scanning de la organización

Tool `GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_AN_ORGANIZATION` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_AN_ORGANIZATION`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: La organización no tiene alertas de code scanning: la respuesta llega vacía.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Alertas de code scanning de `SiberIA-Solutions`:

```composio
type: table
tool: GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_AN_ORGANIZATION
path: alerts
label: Alertas de code scanning
limit: 10
empty: Sin alertas en la organización.
refresh: manual
columns:
  - label: Número
    path: number
  - label: Regla
    path: rule.id
  - label: Gravedad
    path: rule.security_severity_level
  - label: Estado
    path: state
args:
  org: SiberIA-Solutions
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_AN_ORGANIZATION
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
