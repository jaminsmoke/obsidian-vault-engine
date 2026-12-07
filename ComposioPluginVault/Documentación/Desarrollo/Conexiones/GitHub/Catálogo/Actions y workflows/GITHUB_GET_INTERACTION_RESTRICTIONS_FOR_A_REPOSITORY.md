---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY"
nombre: "Get interaction restrictions for a repository"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - value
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
  - "Restricciones de interacción"
---

# Restricciones de interacción (repositorio)

Tool `GITHUB_GET_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value` con el dato principal
- **Limitaciones**: Este endpoint solo funciona en repositorios públicos: en uno privado responde 405 `Interaction limits are not available for private repositories`. Sin restricciones activas devuelve cuerpo vacío, así que el bloque se ve en blanco.

> [!note] Respuesta verificada
> Este endpoint solo funciona en repositorios públicos: en uno privado responde 405 Interaction limits are not available for private repositories.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_INTERACTION_RESTRICTIONS_FOR_A_REPOSITORY
path: limit
label: Límite
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
