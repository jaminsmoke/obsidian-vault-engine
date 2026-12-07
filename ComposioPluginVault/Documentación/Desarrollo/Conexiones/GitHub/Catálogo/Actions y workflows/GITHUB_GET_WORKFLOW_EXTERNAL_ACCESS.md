---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_WORKFLOW_EXTERNAL_ACCESS"
nombre: "Get workflow external access level"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Acceso externo de workflows"
---

# Acceso externo de workflows

Tool `GITHUB_GET_WORKFLOW_EXTERNAL_ACCESS` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_WORKFLOW_EXTERNAL_ACCESS`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value` con el dato principal
- **Limitaciones**: Solo aplica a repositorios internos o privados: en uno público GitHub responde 422 `Access policy only applies to internal and private repositories`. `access_level: none` bloquea cualquier acción externa.

> [!note] Respuesta verificada
> Solo aplica a repositorios internos o privados: en uno público GitHub responde 422 Access policy only applies to internal and private repositories.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_WORKFLOW_EXTERNAL_ACCESS
path: access_level
label: Acceso externo
refresh: manual
args:
  owner: jaminsmoke
  repo: Freemings
```
