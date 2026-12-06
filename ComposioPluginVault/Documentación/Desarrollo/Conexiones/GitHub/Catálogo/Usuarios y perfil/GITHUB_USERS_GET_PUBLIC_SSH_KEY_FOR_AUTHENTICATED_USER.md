---
tags:
  - composio
  - github-tool
slug: "GITHUB_USERS_GET_PUBLIC_SSH_KEY_FOR_AUTHENTICATED_USER"
nombre: "Clave SSH pública por ID"
familia: "Usuarios y perfil"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Clave SSH por ID"
---
# Clave SSH pública por ID

Tool `GITHUB_USERS_GET_PUBLIC_SSH_KEY_FOR_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` con `key_id=125765722`, aunque esa clave aparece en `GITHUB_LIST_PUBLIC_KEYS_FOR_A_USER`. El endpoint `/user/keys/{key_id}` exige el permiso «Git SSH keys» que el token no tiene.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
