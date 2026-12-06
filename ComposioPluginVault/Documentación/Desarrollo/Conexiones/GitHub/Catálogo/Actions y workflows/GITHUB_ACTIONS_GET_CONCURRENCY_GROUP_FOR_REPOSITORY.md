---
tags:
  - composio
  - github-tool
slug: "GITHUB_ACTIONS_GET_CONCURRENCY_GROUP_FOR_REPOSITORY"
nombre: "Get a concurrency group for a repository"
familia: "Actions y workflows"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Grupo de concurrencia"
---

# Consultar un grupo de concurrencia

Tool `GITHUB_ACTIONS_GET_CONCURRENCY_GROUP_FOR_REPOSITORY` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` con `ci` y con `ci-refs/heads/main`: la API solo expone los grupos de concurrencia que tienen una ejecución en curso o en cola, y ninguna de las dos organizaciones disponibles tiene ejecuciones activas ahora mismo.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
