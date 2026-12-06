---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_GET_VARIANT_ANALYSIS"
nombre: "Get the summary of a CodeQL variant analysis"
familia: "Seguridad"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Variant analysis"
---

# Variant analysis de CodeQL

Tool `GITHUB_CODE_SCANNING_GET_VARIANT_ANALYSIS` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Variant analysis not found` con `codeql_variant_analysis_id=1`: la cuenta no tiene ningún variant analysis creado y solo se crean con `GITHUB_CODE_SCANNING_CREATE_VARIANT_ANALYSIS`, que es escritura.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
