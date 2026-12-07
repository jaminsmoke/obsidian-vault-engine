---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SECRET_SCANNING_ALERTS_FOR_A_REPOSITORY"
nombre: "List secret scanning alerts for a repository"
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
  - "Secret scanning"
---

# Alertas de secret scanning

Tool `GITHUB_LIST_SECRET_SCANNING_ALERTS_FOR_A_REPOSITORY` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SECRET_SCANNING_ALERTS_FOR_A_REPOSITORY`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: Requiere secret scanning; `aula-kanban` lo tiene habilitado y devuelve 0 alertas, y los repositorios privados responden 404.

> [!note] Respuesta verificada
> Requiere secret scanning; aula-kanban lo tiene habilitado y devuelve 0 alertas, y los repositorios privados responden 404.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Alertas de secret scanning en `jaminsmoke/aula-kanban`:

```composio
type: table
tool: GITHUB_LIST_SECRET_SCANNING_ALERTS_FOR_A_REPOSITORY
path: alerts
label: Alertas de secret scanning
limit: 10
empty: Sin secretos detectados.
refresh: manual
columns:
  - label: Número
    path: number
  - label: Tipo de secreto
    path: secret_type
  - label: Estado
    path: state
  - label: Detectada
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: aula-kanban
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_SECRET_SCANNING_ALERTS_FOR_A_REPOSITORY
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
  default: "aula-kanban"
  required: true
args:
  owner: jaminsmoke
  repo: aula-kanban
```
