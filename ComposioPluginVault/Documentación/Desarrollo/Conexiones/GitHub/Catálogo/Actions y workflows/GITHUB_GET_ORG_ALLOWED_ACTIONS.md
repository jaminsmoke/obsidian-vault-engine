---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ORG_ALLOWED_ACTIONS"
nombre: "Get allowed actions and workflows for an org"
familia: "Actions y workflows"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Acciones permitidas (organización)"
---

# Acciones permitidas en la organización

Tool `GITHUB_GET_ORG_ALLOWED_ACTIONS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 403 `You must be an org admin or have the actions policies fine-grained permission`: la cuenta es administradora de `SiberIA-Solutions`, pero la conexión no incluye el permiso `admin:org` que exige el endpoint.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
