---
tags:
  - composio
  - github-tool
slug: "GITHUB_REPOS_GET_REPO_RULESET_VERSION"
nombre: "Ver una versión de un ruleset"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - form
  - actions
  - button
  - value
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Ver una versión de un ruleset"
---

# Ver una versión de un ruleset

Tool `GITHUB_REPOS_GET_REPO_RULESET_VERSION` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REPOS_GET_REPO_RULESET_VERSION`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: `ruleset_id` y `version_id` viajan como cadena; con un `version_id` inventado la API responde 404. Hay que sacarlo del historial del ruleset.

Devuelve el estado del ruleset en una versión concreta.

> [!note] Respuesta verificada
> Con `ruleset_id` `28924689` y `version_id` `61424275` devuelve el estado completo: `name: "proteccion-main"`, `enforcement: "active"`, `rules: [{"type":"deletion"},{"type":"non_fast_forward"}]` y `source: "jaminsmoke/composio-catalogo-pruebas"`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REPOS_GET_REPO_RULESET_VERSION
label: Ver una versión de un ruleset
description: Devuelve el estado del ruleset en una versión concreta.
submit: Ver versión
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: ruleset_id
    label: "Id del ruleset"
    required: true
    placeholder: "28924689"
  - key: version_id
    label: "Id de la versión"
    required: true
    placeholder: "61424275"
```
