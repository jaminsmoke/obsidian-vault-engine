---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_GET_GPG_KEY_FOR_AUTHENTICATED_USER"
nombre: "Clave GPG por ID"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Clave GPG por ID"
---
# Clave GPG por ID

Tool `GITHUB_USERS_GET_GPG_KEY_FOR_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` con `gpg_key_id=1`. La cuenta no tiene claves GPG (`gpg_keys: []`), así que no existe ningún ID válido que consultar.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
