---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_GET_SSH_SIGNING_KEY_FOR_AUTHENTICATED_USER"
nombre: "Clave de firma SSH por ID"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Firma SSH por ID"
---
# Clave de firma SSH por ID

Tool `GITHUB_USERS_GET_SSH_SIGNING_KEY_FOR_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` con `ssh_signing_key_id=1`. La cuenta no tiene claves de firma SSH (`keys: []`), así que no hay ID válido.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
