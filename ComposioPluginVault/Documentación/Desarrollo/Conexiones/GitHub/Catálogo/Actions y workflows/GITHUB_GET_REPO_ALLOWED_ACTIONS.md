---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPO_ALLOWED_ACTIONS"
nombre: "Get allowed actions and workflows for a repository"
familia: "Actions y workflows"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Acciones permitidas (repositorio)"
---

# Acciones permitidas en el repositorio

Tool `GITHUB_GET_REPO_ALLOWED_ACTIONS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: GitHub responde 409 `All actions and workflows are allowed on this repository` cuando el repositorio no restringe acciones: no hay objeto que mostrar. Haría falta un repositorio con `allowed_actions: selected`.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
