---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_APP"
nombre: "Datos de una GitHub App"
familia: "Apps y tokens"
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
  - "Datos de una GitHub App"
---

# Datos de una GitHub App

Tool `GITHUB_GET_AN_APP` · lectura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_APP`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con identidad, propietario y URL pública
- **Limitaciones**: Solo resuelve apps públicas: `probot` devuelve 404 y `renovate` responde con id 2740, propietario `mend` y `client_id` `Iv1.9f820358a2aa6747`. No requiere token de la app.

> [!note] Respuesta verificada
> Solo resuelve apps públicas: probot devuelve 404 y renovate responde con id 2740, propietario mend y client_id Iv1.9f820358a2aa6747.

Obtiene la ficha pública de una GitHub App por su slug: identidad, propietario, URLs, permisos y eventos suscritos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_AN_APP
label: GitHub App
refresh: manual
props:
  - path: name
    label: Nombre
  - path: slug
    label: Slug
  - path: owner.login
    label: Propietario
  - path: external_url
    label: Web
args:
  app_slug: renovate
```
