---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_GET_ALERT"
nombre: "Get a secret scanning alert"
familia: "Seguridad"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Detalle de secret scanning"
---

# Alerta de secret scanning

Tool `GITHUB_SECRET_SCANNING_GET_ALERT` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: 404 `Secret scanning is disabled on this repository` en los repositorios privados; en los públicos (`aula-kanban`, `codarch-city`, `FrontendMentors`) el listado devuelve 0 alertas, así que no hay un `alert_number` real.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
