---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ACCESS_RESTRICTIONS"
nombre: "Restricciones de acceso de una rama"
familia: "Apps y tokens"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "parcial"
aliases:
  - "Restricciones de acceso de una rama"
---

# Restricciones de acceso de una rama

Tool `GITHUB_GET_ACCESS_RESTRICTIONS` · lectura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_ACCESS_RESTRICTIONS`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` cuando la rama protegida restrinja apps o equipos
- **Limitaciones**: Devuelve `apps`, `teams`, `users` y sus URLs en `null` con `composio_execution_message` explicando el caso, tanto en `jaminsmoke/PersonalBar` como en `SiberIA-Solutions/dehesa-official-plugins` sobre `main`: ninguna de las dos ramas está protegida con restricciones de acceso.

Lista las apps, equipos y personas autorizados a empujar a una rama protegida.

Sin ejemplo: ninguna rama probada tiene restricciones de acceso configuradas.

