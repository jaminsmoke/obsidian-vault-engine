---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_FEEDS"
nombre: "Get feeds"
familia: "Actividad y feeds"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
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
  - "Feeds"
---

# Feeds

Tool `GITHUB_GET_FEEDS` · lectura · Actividad y feeds.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_FEEDS`
- **Familia**: Actividad y feeds
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value` con un enlace del objeto `_links`
- **Limitaciones**: No necesita `args`. Devuelve enlaces Atom; no devuelve los elementos del feed.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Feed público

```composio
type: value
tool: GITHUB_GET_FEEDS
path: _links.current_user_public.href
label: Feed público
format: link
refresh: manual
```

## Enlaces

```composio
type: fields
tool: GITHUB_GET_FEEDS
label: Feeds disponibles
refresh: manual
props:
  - path: _links.current_user_public.href
    label: Perfil público
    format: link
  - path: _links.repository_discussions.href
    label: Discusiones
  - path: _links.security_advisories.href
    label: Avisos de seguridad
```
