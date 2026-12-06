---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SELECTED_REPOSITORIES_FOR_A_USER_SECRET"
nombre: "Repositorios de un secreto"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Repos del secreto"
---
# Repositorios de un secreto

Tool `GITHUB_LIST_SELECTED_REPOSITORIES_FOR_A_USER_SECRET` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` con `secret_name=COMPOSIO_TEST`: el secreto no existe porque la cuenta no tiene secretos de Codespaces. Sin un secreto real no hay lista de repositorios seleccionados que leer.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
