---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_ORGANIZATION_MEMBERSHIPS_FOR_THE_AUTHENTICATED_U"
nombre: "Tus pertenencias a organizaciones"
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
  - "Tus pertenencias a organizaciones"
---

# Tus pertenencias a organizaciones

Tool `GITHUB_LIST_ORGANIZATION_MEMBERSHIPS_FOR_THE_AUTHENTICATED_U` · lectura · Equipos y miembros.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_ORGANIZATION_MEMBERSHIPS_FOR_THE_AUTHENTICATED_U`
- **Familia**: Equipos y miembros
- **Bloques compatibles**: `list`, `value`, `button`, `actions`, `form`
- **Recomendado**: `list` con los datos de la respuesta
- **Limitaciones**: Incluye el rol y el estado de cada pertenencia, útil para saber dónde eres administrador.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: list
tool: GITHUB_LIST_ORGANIZATION_MEMBERSHIPS_FOR_THE_AUTHENTICATED_U
path: memberships
label: Tus pertenencias a organizaciones
item: "{{organization.login}}"
subtitle: "{{role}} · {{state}}"
limit: 10
empty: Sin pertenencias.
args:
```
