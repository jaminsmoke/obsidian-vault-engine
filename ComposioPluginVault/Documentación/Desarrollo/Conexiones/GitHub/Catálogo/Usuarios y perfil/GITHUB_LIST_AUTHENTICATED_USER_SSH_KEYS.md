---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_AUTHENTICATED_USER_SSH_KEYS"
nombre: "Claves SSH de la cuenta"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Claves SSH propias"
---
# Claves SSH de la cuenta

Tool `GITHUB_LIST_AUTHENTICATED_USER_SSH_KEYS` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` en `/user/keys`. El token no tiene el permiso de cuenta «Git SSH keys» (scopes actuales: `gist, project, read:org, repo, workflow`). La lista pública por usuario sí funciona.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
