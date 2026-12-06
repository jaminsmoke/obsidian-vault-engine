---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_WATCHERS"
nombre: "List watchers"
familia: "Notificaciones y social"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Watchers del repositorio"
---

# Watchers del repositorio

Tool `GITHUB_LIST_WATCHERS` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, limitada por permisos del repositorio
- **Limitación**: Funciona en repositorios propios o donde el token puede consultar watchers, pero devolvió 404 en repositorios públicos ajenos como `microsoft/vscode` y `octocat/Hello-World`. La lista va en `details`.
- **Alternativa**: Para repositorios observados por la cuenta usa [[GITHUB_LIST_REPOSITORIES_WATCHED_BY_THE_AUTHENTICATED_USER]].

## Pendiente

No hay un ejemplo que funcione de forma general en repositorios públicos. Se deja sin bloque para no publicar una ficha que falle al abrirse.
