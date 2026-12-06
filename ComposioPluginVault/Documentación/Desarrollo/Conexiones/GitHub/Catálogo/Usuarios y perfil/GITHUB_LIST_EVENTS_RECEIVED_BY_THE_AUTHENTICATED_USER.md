---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_EVENTS_RECEIVED_BY_THE_AUTHENTICATED_USER"
nombre: "Eventos recibidos"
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
  - "Eventos recibidos"
---
# Eventos recibidos

Tool `GITHUB_LIST_EVENTS_RECEIVED_BY_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_EVENTS_RECEIVED_BY_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `events: []` para `jaminsmoke`: la cuenta no recibe eventos de repositorios ajenos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Actividad de repositorios de otros usuarios que le llega a esta cuenta. Vacío es un resultado válido.

```composio
type: list
tool: GITHUB_LIST_EVENTS_RECEIVED_BY_THE_AUTHENTICATED_USER
label: "Eventos recibidos"
path: "events"
limit: 20
item: "{{type}} · {{repo.name}}"
empty: "Sin eventos recibidos."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_EVENTS_RECEIVED_BY_THE_AUTHENTICATED_USER
label: "Revisar eventos recibidos"
args:
  username: "jaminsmoke"
```
