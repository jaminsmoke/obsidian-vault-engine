---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CODE_SCANNING_ALERT"
nombre: "Get a code scanning alert"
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
  - "Alerta de code scanning"
---

# Alerta de code scanning

Tool `GITHUB_GET_CODE_SCANNING_ALERT` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CODE_SCANNING_ALERT`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Solo funciona en repositorios con code scanning; `PersonalComander` tiene la alerta 1, ya corregida.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Alerta 1 de `jaminsmoke/PersonalComander`:

```composio
type: fields
tool: GITHUB_GET_CODE_SCANNING_ALERT
label: Alerta de code scanning
refresh: manual
props:
  - path: number
    label: Número
  - path: state
    label: Estado
  - path: rule.id
    label: Regla
  - path: rule.security_severity_level
    label: Gravedad
  - path: html_url
    label: Enlace
    format: link
args:
  owner: jaminsmoke
  repo: PersonalComander
  alert_number: 1
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_CODE_SCANNING_ALERT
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
  default: "PersonalComander"
  required: true
- key: alert_number
  label: Número de alerta
  default: 1
  required: true
  type: number
args:
  owner: jaminsmoke
  repo: PersonalComander
  alert_number: 1
```
