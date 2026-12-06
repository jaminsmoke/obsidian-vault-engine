---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT"
nombre: "Get AI Scan enablement for a repository"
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
  - "Escaneo con IA"
---

# Escaneo con IA del repositorio

Tool `GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: `pr_scan` y `repository_scan` llegan como `disabled`: el escaneo con IA requiere GitHub Advanced Security.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Ajuste de escaneo con IA en `jaminsmoke/PersonalBar`:

```composio
type: fields
tool: GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT
label: Escaneo con IA
refresh: manual
props:
  - path: repository_scan
    label: Escaneo del repositorio
  - path: pr_scan
    label: Escaneo de pull requests
args:
  owner: jaminsmoke
  repo: PersonalBar
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_CODE_SCANNING_GET_AI_SCAN_ENABLEMENT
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
