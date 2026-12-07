---
tags:
  - composio
  - github-tool
slug: "GITHUB_API_ROOT"
nombre: "Raíz de la API de GitHub"
familia: "API y utilidades"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Raíz de la API de GitHub"
---

# Raíz de la API de GitHub

Tool `GITHUB_API_ROOT` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_API_ROOT`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Devuelve los 33 endpoints de la API REST con sus plantillas de URL; sirve para descubrir rutas sin documentación.

> [!note] Respuesta verificada
> Devuelve los 33 endpoints de la API REST con sus plantillas de URL; sirve para descubrir rutas sin documentación.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_API_ROOT
label: Raíz de la API de GitHub
refresh: manual
props:
  - path: current_user_url
    label: "Usuario actual"
  - path: rate_limit_url
    label: "Límite"
  - path: repository_url
    label: "Repositorios"
```
