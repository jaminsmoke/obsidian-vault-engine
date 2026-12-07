---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PARENT_ISSUE"
nombre: "Issue padre"
familia: "Issues"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Issue padre"
---
# Issue padre

Tool `GITHUB_GET_PARENT_ISSUE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `No parent issue found` en `/repos/ComposioHQ/composio/issues/5716/parent` y en los issues de `jaminsmoke` probados (`hibernation-harness#1`, `#8`). Ninguno de los issues accesibles tiene padre, así que la respuesta correcta del endpoint —que no hay— llega como error y no como dato.

## Pendiente

Falta un issue que sea sub-issue de otro para ver el objeto padre. El formulario puede construirse, pero el bloque fallaría en los repositorios disponibles.
