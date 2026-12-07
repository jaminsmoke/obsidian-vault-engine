---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_DEPENDABOT_ALERTS"
nombre: "List repository Dependabot alerts"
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
  - "Dependabot (listado)"
---

# Listado de alertas de Dependabot

Tool `GITHUB_LIST_REPOSITORY_DEPENDABOT_ALERTS` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_DEPENDABOT_ALERTS`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: Requiere Dependabot habilitado; `PersonalBar` devuelve 30 alertas y el repositorio de ejemplo responde 403.

> [!note] Respuesta verificada
> Requiere Dependabot habilitado; PersonalBar devuelve 30 alertas y el repositorio de ejemplo responde 403.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Alertas de Dependabot de `jaminsmoke/PersonalBar`:

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_DEPENDABOT_ALERTS
path: alerts
label: Alertas de Dependabot
limit: 10
empty: Sin alertas.
refresh: manual
columns:
  - label: Número
    path: number
  - label: Paquete
    path: dependency.package.name
  - label: Gravedad
    path: security_advisory.severity
  - label: Estado
    path: state
args:
  owner: jaminsmoke
  repo: PersonalBar
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_REPOSITORY_DEPENDABOT_ALERTS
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
