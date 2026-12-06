---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_LIST_SSH_SIGNING_KEYS_FOR_AUTHENTICATED_USER"
nombre: "Claves de firma SSH de la cuenta"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Firma SSH propia"
---
# Claves de firma SSH de la cuenta

Tool `GITHUB_USERS_LIST_SSH_SIGNING_KEYS_FOR_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` en `/user/ssh_signing_keys`: el token no tiene el permiso de cuenta correspondiente. La variante pública responde con `keys: []`.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
