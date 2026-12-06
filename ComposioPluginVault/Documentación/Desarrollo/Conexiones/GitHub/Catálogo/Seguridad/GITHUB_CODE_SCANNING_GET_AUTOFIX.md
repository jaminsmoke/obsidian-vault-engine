---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SCANNING_GET_AUTOFIX"
nombre: "Get the status of an autofix for a code scanning alert"
familia: "Seguridad"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Autofix de code scanning"
---

# Autofix de una alerta de code scanning

Tool `GITHUB_CODE_SCANNING_GET_AUTOFIX` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 400 `No suggested fix found` con `alert_number=1` en `jaminsmoke/PersonalComander`: la alerta existe pero está corregida (`state: fixed`) y GitHub no genera autofix para ella. Haría falta una alerta abierta con corrección sugerida.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
