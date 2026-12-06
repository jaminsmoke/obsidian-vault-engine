---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ORGANIZATION_PUBLIC_KEY_FOR_DEPENDABOT"
nombre: "Fetch Public Key For Secret Encryption"
familia: "Seguridad"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Clave pública de Dependabot"
---

# Clave pública de Dependabot de la organización

Tool `GITHUB_GET_ORGANIZATION_PUBLIC_KEY_FOR_DEPENDABOT` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 403 `Must have admin rights to Repository` en `SiberIA-Solutions`: la clave pública para secretos de Dependabot exige administración de la organización y la conexión no incluye `admin:org`.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
