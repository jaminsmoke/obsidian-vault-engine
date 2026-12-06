---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT_FOR_ORG"
nombre: "Get the AI Scan setting for an organization"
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
  - "Escaneo con IA (organización)"
---

# Escaneo con IA de la organización

Tool `GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT_FOR_ORG` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT_FOR_ORG`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: La organización hereda el ajuste en `disabled`; cambiarlo exigiría administración de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Ajuste de escaneo con IA en `SiberIA-Solutions`:

```composio
type: fields
tool: GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT_FOR_ORG
label: Escaneo con IA
refresh: manual
props:
  - path: repository_scan
    label: Escaneo de repositorios
  - path: pr_scan
    label: Escaneo de pull requests
args:
  org: SiberIA-Solutions
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT_FOR_ORG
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
