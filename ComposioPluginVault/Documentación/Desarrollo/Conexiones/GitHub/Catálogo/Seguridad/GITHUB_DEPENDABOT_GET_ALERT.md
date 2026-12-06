---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDABOT_GET_ALERT"
nombre: "Get a Dependabot alert"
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
  - "Alerta de Dependabot"
---

# Consultar una alerta de Dependabot

Tool `GITHUB_DEPENDABOT_GET_ALERT` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDABOT_GET_ALERT`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Necesita un `alert_number` real; en `PersonalBar` la alerta 50 está `fixed`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Detalle de la alerta 50 de `jaminsmoke/PersonalBar`:

```composio
type: fields
tool: GITHUB_DEPENDABOT_GET_ALERT
label: Alerta de Dependabot
refresh: manual
props:
  - path: number
    label: Número
  - path: state
    label: Estado
  - path: dependency.package.name
    label: Paquete
  - path: security_advisory.severity
    label: Gravedad
  - path: dependency.manifest_path
    label: Manifiesto
  - path: html_url
    label: Enlace
    format: link
args:
  owner: jaminsmoke
  repo: PersonalBar
  alert_number: 50
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_DEPENDABOT_GET_ALERT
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
- key: alert_number
  label: Número de alerta
  default: 50
  required: true
  type: number
args:
  owner: jaminsmoke
  repo: PersonalBar
  alert_number: 50
```
