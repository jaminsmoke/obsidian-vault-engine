---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_A_REPOSITORY"
nombre: "List code scanning alerts for a repository"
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
  - "Code scanning"
---

# Alertas de code scanning del repositorio

Tool `GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_A_REPOSITORY` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_A_REPOSITORY`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: Requiere code scanning habilitado; `PersonalComander` devuelve una alerta y el repositorio de ejemplo, ninguna.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Alertas de code scanning en `jaminsmoke/PersonalComander`:

```composio
type: table
tool: GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_A_REPOSITORY
path: alerts
label: Alertas de code scanning
limit: 10
empty: Sin alertas.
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
  - label: Enlace
    path: html_url
    format: link
args:
  owner: jaminsmoke
  repo: PersonalComander
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_CODE_SCANNING_ALERTS_FOR_A_REPOSITORY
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
args:
  owner: jaminsmoke
  repo: PersonalComander
```
