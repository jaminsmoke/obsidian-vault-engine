---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_EVENTS_FOR_USER"
nombre: "Actividad de un usuario"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Eventos de usuario"
---
# Actividad de un usuario

Tool `GITHUB_LIST_EVENTS_FOR_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_EVENTS_FOR_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 25 eventos para `jaminsmoke`, misma forma que el feed autenticado (`events`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Feed público de cualquier usuario; sirve también para la propia cuenta.

```composio
type: timeline
tool: GITHUB_LIST_EVENTS_FOR_USER
label: "Actividad del usuario"
path: "events"
limit: 10
item: "{{type}}"
subtitle: "{{repo.name}}"
datePath: "created_at"
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: form
tool: GITHUB_LIST_EVENTS_FOR_USER
label: "Consultar actividad"
description: "Mismos argumentos que el ejemplo, con campos editables."
submit: "Ejecutar"
fields:
- key: username
  label: "Usuario"
  default: "jaminsmoke"
  required: true
args:
  username: "jaminsmoke"
```
