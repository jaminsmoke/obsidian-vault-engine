---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PAGES_SITE"
nombre: "Sitio de GitHub Pages"
familia: "Despliegues y Pages"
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
  - "Sitio de GitHub Pages"
---

# Sitio de GitHub Pages

Tool `GITHUB_GET_PAGES_SITE` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PAGES_SITE`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Con `build_type: legacy` el sitio se construye desde la rama, no con un workflow de Actions.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_PAGES_SITE
label: Sitio de GitHub Pages
refresh: manual
props:
  - path: status
    label: "Estado"
  - path: html_url
    label: "URL"
  - path: build_type
    label: "Tipo de build"
  - path: https_enforced
    label: "HTTPS obligatorio"
  - path: custom_404
    label: "404 propio"
args:
  owner: jaminsmoke
  repo: PersonalBar
```
