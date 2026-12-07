---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_GET_PARENT"
nombre: "Padre del issue (variante)"
familia: "Issues"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Padre del issue (variante)"
---
# Padre del issue (variante)

Tool `GITHUB_ISSUES_GET_PARENT` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `No parent issue found` en `/repos/ComposioHQ/composio/issues/5716/parent`, igual que `GITHUB_GET_PARENT_ISSUE`. La tool duplica el endpoint de sub-issues y devuelve el mismo error cuando el issue es de primer nivel.

## Pendiente

Hace falta un issue que sea sub-issue de otro. Ninguno de los issues accesibles en `ComposioHQ/composio` ni en `jaminsmoke` tiene padre.
