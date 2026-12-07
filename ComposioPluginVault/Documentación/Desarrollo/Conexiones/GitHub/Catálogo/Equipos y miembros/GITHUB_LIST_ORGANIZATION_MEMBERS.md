---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATION_MEMBERS"
nombre: "Miembros de la organización"
familia: "Equipos y miembros"
tipo: "lectura"
bloque_recomendado:
  - list
bloque_compatible:
  - list
  - value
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
  - "Miembros de la organización"
---

# Miembros de la organización

Tool `GITHUB_LIST_ORGANIZATION_MEMBERS` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATION_MEMBERS`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: Con el filtro por defecto solo aparecen los miembros visibles para la cuenta; hoy hay uno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_ORGANIZATION_MEMBERS
path: members
label: Miembros de la organización
item: "{{login}}"
subtitle: "{{type}} · id {{id}}"
limit: 10
empty: Sin miembros.
args:
  org: "SiberIA-Solutions"
```
