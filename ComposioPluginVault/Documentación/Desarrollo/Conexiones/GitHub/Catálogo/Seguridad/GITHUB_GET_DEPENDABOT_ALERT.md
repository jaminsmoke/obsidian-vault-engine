---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEPENDABOT_ALERT"
nombre: "Get Dependabot alert"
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
  - "Detalle de Dependabot"
---

# Detalle de una alerta de Dependabot

Tool `GITHUB_GET_DEPENDABOT_ALERT` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DEPENDABOT_ALERT`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Devuelve la misma alerta que `GITHUB_DEPENDABOT_GET_ALERT`, pero envuelta en `alert`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Alerta 50 de `jaminsmoke/PersonalBar` con el envoltorio `alert`:

```composio
type: fields
tool: GITHUB_GET_DEPENDABOT_ALERT
label: Alerta de Dependabot
refresh: manual
props:
  - path: alert.number
    label: Número
  - path: alert.state
    label: Estado
  - path: alert.dependency.package.name
    label: Paquete
  - path: alert.security_advisory.severity
    label: Gravedad
  - path: alert.html_url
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
tool: GITHUB_GET_DEPENDABOT_ALERT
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
