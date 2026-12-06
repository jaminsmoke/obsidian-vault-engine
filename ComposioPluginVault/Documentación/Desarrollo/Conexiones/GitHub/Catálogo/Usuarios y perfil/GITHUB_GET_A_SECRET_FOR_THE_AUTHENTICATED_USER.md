---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_SECRET_FOR_THE_AUTHENTICATED_USER"
nombre: "Secreto de Codespaces"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Secreto de la cuenta"
---
# Secreto de Codespaces

Tool `GITHUB_GET_A_SECRET_FOR_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` con `secret_name=COMPOSIO_TEST`. La cuenta no tiene ningún secreto de Codespaces (`secrets: []`, `total_count: 0`), así que no hay nombre real que consultar.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
