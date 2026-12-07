---
tags:
  - composio
  - github-tool
slug: "GITHUB_ISSUES_GET_ISSUE_ARTIFACT"
nombre: "Artefacto de un issue"
familia: "Issues"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Artefacto de un issue"
---
# Artefacto de un issue

Tool `GITHUB_ISSUES_GET_ISSUE_ARTIFACT` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- - **Limitaciones**: Necesita `artifact_number`, no `artifact_id`; sin ese campo la API responde 400 con los campos que faltan. El issue tiene que tener artefactos: en un issue normal la ruta devuelve 404.

## Pendiente

Falta un issue con artefactos (`artifact_number` real). Sin ese número la ficha no puede mostrar datos.
