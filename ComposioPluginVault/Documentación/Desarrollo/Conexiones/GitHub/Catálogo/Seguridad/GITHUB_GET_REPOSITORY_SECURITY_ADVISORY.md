---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_SECURITY_ADVISORY"
nombre: "Get repository security advisory"
familia: "Seguridad"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Aviso del repositorio"
---

# Aviso de seguridad del repositorio

Tool `GITHUB_GET_REPOSITORY_SECURITY_ADVISORY` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Not Found` incluso con un GHSA global válido: revisé los 49 repositorios disponibles y ninguno tiene avisos de seguridad propios (`LIST_REPOSITORY_SECURITY_ADVISORIES` devuelve listas vacías).

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
