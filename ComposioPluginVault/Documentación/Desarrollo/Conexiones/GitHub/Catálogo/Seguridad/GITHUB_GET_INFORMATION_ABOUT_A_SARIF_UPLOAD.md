---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_INFORMATION_ABOUT_A_SARIF_UPLOAD"
nombre: "Get information about a sarif upload"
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
  - "Subida SARIF"
---

# Estado de una subida SARIF

Tool `GITHUB_GET_INFORMATION_ABOUT_A_SARIF_UPLOAD` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_INFORMATION_ABOUT_A_SARIF_UPLOAD`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: El `sarif_id` procede de un análisis real (`52f192b8-…`); un id inventado devuelve 404.

> [!note] Respuesta verificada
> El sarif_id procede de un análisis real (52f192b8-…); un id inventado devuelve 404.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Estado de la subida SARIF del último análisis de `jaminsmoke/PersonalBar`:

```composio
type: fields
tool: GITHUB_GET_INFORMATION_ABOUT_A_SARIF_UPLOAD
label: Subida SARIF
refresh: manual
props:
  - path: processing_status
    label: Estado
  - path: analyses_url
    label: Análisis
    format: link
args:
  owner: jaminsmoke
  repo: PersonalBar
  sarif_id: "52f192b8-ecc7-11f1-93cd-9aed8a138060"
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_INFORMATION_ABOUT_A_SARIF_UPLOAD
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
- key: sarif_id
  label: ID del SARIF
  default: "52f192b8-ecc7-11f1-93cd-9aed8a138060"
  required: true
args:
  owner: jaminsmoke
  repo: PersonalBar
  sarif_id: 52f192b8-ecc7-11f1-93cd-9aed8a138060
```
