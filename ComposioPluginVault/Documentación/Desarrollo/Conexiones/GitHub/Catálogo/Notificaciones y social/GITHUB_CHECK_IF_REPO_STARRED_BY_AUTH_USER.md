---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_REPO_STARRED_BY_AUTH_USER"
nombre: "Check if a repository is starred by the authenticated user (Deprecated)"
familia: "Notificaciones y social"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Comprobar destacado legacy"
---

# Comprobar destacado legacy

Tool `GITHUB_CHECK_IF_REPO_STARRED_BY_AUTH_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de una respuesta útil y reproducible
- **Limitación**: Es un endpoint legacy y deprecado. En un repositorio no destacado devuelve 404, que el plugin muestra como error; en uno destacado responde 200 con `Action executed successfully` pero sin un campo booleano que se pueda pintar.
- **Alternativa**: Usa [[GITHUB_CHECK_REPOSITORY_STARRED]], que devuelve `is_starred` y funciona tanto para `true` como para `false`.

## Pendiente

La tool existe y el formulario puede construirse con `owner` y `repo`, pero no hay una respuesta de datos fiable para un bloque de ejemplo. Se deja sin bloque para no publicar una ficha que falle al abrirse.
