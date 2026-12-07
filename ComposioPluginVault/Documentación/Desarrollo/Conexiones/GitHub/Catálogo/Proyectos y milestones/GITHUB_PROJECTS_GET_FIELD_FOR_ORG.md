---
tags:
  - composio
  - github-tool
slug: "GITHUB_PROJECTS_GET_FIELD_FOR_ORG"
nombre: "Un campo de proyecto de organización"
familia: "Proyectos y milestones"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Un campo de proyecto de organización"
---
# Un campo de proyecto de organización

Tool `GITHUB_PROJECTS_GET_FIELD_FOR_ORG` · lectura · Proyectos y milestones.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` en `/orgs/SiberIA-Solutions/projects/fields` con el `field_id` del nodo y con `1`: ese endpoint REST no está disponible.

## Pendiente

Los campos se obtienen con `GITHUB_PROJECTS_LIST_FIELDS_FOR_ORG`, que sí responde con los 10 campos.
