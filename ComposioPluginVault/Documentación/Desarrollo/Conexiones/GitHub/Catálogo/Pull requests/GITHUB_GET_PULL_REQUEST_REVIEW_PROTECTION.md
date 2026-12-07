---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PULL_REQUEST_REVIEW_PROTECTION"
nombre: "Get Pull Request Review Protection"
familia: "Pull requests"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Protección de reviews de una rama"
---

# Protección de reviews de una rama

Tool `GITHUB_GET_PULL_REQUEST_REVIEW_PROTECTION` · lectura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Familia**: Revisión
- **Estado**: parcial, pendiente de un ejemplo con datos propios
- **Limitación**: Requiere una rama con protección clásica de reviews y administración del repositorio. `microsoft/vscode` y `WebLandingPage` devolvieron 404, y en un repositorio propio recién creado la protección no se pudo activar: la API respondió 403 «You may not have admin access». Sin administración no hay rama protegida que consultar.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta útil y reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
