---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_LIST_GPG_KEYS_FOR_AUTHENTICATED_USER"
nombre: "Claves GPG de la cuenta"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "GPG propias"
---
# Claves GPG de la cuenta

Tool `GITHUB_USERS_LIST_GPG_KEYS_FOR_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` en `/user/gpg_keys`, por el mismo permiso de cuenta ausente. La variante pública `GITHUB_LIST_GPG_KEYS_FOR_A_USER` responde y devuelve `gpg_keys: []`.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
