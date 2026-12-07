---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDABOT_LIST_ALERTS_FOR_REPO"
nombre: "List Dependabot alerts for a repository"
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
  - "Dependabot (repositorio)"
---

# Alertas de Dependabot del repositorio

Tool `GITHUB_DEPENDABOT_LIST_ALERTS_FOR_REPO` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDABOT_LIST_ALERTS_FOR_REPO`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: Necesita Dependabot habilitado en el repositorio; `PersonalBar` devuelve 30 alertas y el repositorio de ejemplo, ninguna.

> [!note] Respuesta verificada
> Necesita Dependabot habilitado en el repositorio; PersonalBar devuelve 30 alertas y el repositorio de ejemplo, ninguna.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Alertas de Dependabot en `jaminsmoke/PersonalBar`:

```composio
type: table
tool: GITHUB_DEPENDABOT_LIST_ALERTS_FOR_REPO
path: details
label: Alertas de Dependabot
limit: 10
empty: Sin alertas.
refresh: manual
link: "{{html_url}}"
columns:
  - label: Número
    path: number
  - label: Paquete
    path: dependency.package.name
  - label: Gravedad
    path: security_advisory.severity
  - label: Estado
    path: state
  - label: Publicada
    path: created_at
    format: date
args:
  owner: jaminsmoke
  repo: PersonalBar
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_DEPENDABOT_LIST_ALERTS_FOR_REPO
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
