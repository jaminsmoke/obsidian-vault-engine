---
tags:
  - composio
  - github-tool
slug: "GITHUB_IS_REPOSITORY_STARRED_BY_THE_USER"
nombre: "Check if a repository is starred by the user"
familia: "Notificaciones y social"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Comprobar destacado por código"
---

# Comprobar destacado por código

Tool `GITHUB_IS_REPOSITORY_STARRED_BY_THE_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de una respuesta con datos
- **Limitación**: Solo devuelve 204 cuando el repositorio está destacado y 404 cuando no lo está; no incluye cuerpo booleano. El 404 se muestra como error, así que no sirve como bloque de consulta para ambos casos.
- **Alternativa**: Usa [[GITHUB_CHECK_REPOSITORY_STARRED]], que normaliza la respuesta en `is_starred`.

## Pendiente

La tool existe y acepta `owner` y `repo`, pero no hay un valor estable que pintar. Se deja sin bloque de ejemplo.
