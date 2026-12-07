---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_STAR_HISTORY"
nombre: "Get repository star history"
familia: "Notificaciones y social"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Historial de estrellas"
---

# Historial de estrellas

Tool `GITHUB_GET_REPOSITORY_STAR_HISTORY` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_STAR_HISTORY`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con semana y total
- **Limitaciones**: Devuelve hasta 30 registros semanales por página, del más reciente al más antiguo. `week` es un timestamp Unix en segundos; se muestra como texto para no interpretarlo como fecha.

> [!note] Respuesta verificada
> Devuelve hasta 30 registros semanales por página, del más reciente al más antiguo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Historial

```composio
type: table
tool: GITHUB_GET_REPOSITORY_STAR_HISTORY
path: history
label: Historial de estrellas
limit: 10
empty: Sin historial.
refresh: manual
columns:
  - label: Semana
    path: week
    format: text
  - label: Total
    path: total
    format: text
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```

## Valor suelto

```composio
type: value
tool: GITHUB_GET_REPOSITORY_STAR_HISTORY
path: history.0.total
label: Estrellas esta semana
format: number
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 1
```
