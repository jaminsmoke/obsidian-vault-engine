---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIVITY_GET_STARGAZER_COUNT_FOR_REPO"
nombre: "Get stargazer count for a repository"
familia: "Notificaciones y social"
tipo: "lectura"
bloque_recomendado:
  - value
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
  - "Contador de estrellas"
---

# Contador de estrellas

Tool `GITHUB_ACTIVITY_GET_STARGAZER_COUNT_FOR_REPO` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ACTIVITY_GET_STARGAZER_COUNT_FOR_REPO`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` con `format: text` para ver el entero exacto
- **Limitaciones**: `owner` y `repo` son obligatorios. El conteo no incluye a quienes retiraron su estrella; se muestra como texto para conservar el entero sin separador decimal.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Conteo

```composio
type: value
tool: GITHUB_ACTIVITY_GET_STARGAZER_COUNT_FOR_REPO
path: count
label: Estrellas
format: text
refresh: manual
args:
  owner: stablyai
  repo: orca
```
