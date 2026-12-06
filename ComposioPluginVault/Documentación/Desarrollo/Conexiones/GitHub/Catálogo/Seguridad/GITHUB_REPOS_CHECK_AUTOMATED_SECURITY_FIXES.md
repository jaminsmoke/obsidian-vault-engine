---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_CHECK_AUTOMATED_SECURITY_FIXES"
nombre: "Check if Dependabot security updates are enabled for a repository"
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
  - "Correcciones automáticas"
---

# Correcciones automáticas de seguridad

Tool `GITHUB_REPOS_CHECK_AUTOMATED_SECURITY_FIXES` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_CHECK_AUTOMATED_SECURITY_FIXES`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: `enabled` y `paused` son por repositorio; en `PersonalBar` están activadas pero en pausa.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Estado de las actualizaciones de seguridad de Dependabot en `jaminsmoke/PersonalBar`:

```composio
type: fields
tool: GITHUB_REPOS_CHECK_AUTOMATED_SECURITY_FIXES
label: Correcciones automáticas
refresh: manual
props:
  - path: enabled
    label: Habilitadas
    format: boolean
  - path: paused
    label: En pausa
    format: boolean
args:
  owner: jaminsmoke
  repo: PersonalBar
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_REPOS_CHECK_AUTOMATED_SECURITY_FIXES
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
