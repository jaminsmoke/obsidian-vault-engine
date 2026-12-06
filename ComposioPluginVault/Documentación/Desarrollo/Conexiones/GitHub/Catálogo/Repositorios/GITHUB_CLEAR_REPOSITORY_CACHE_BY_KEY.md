---
tags:
  - composio
  - github-tool
slug: "GITHUB_CLEAR_REPOSITORY_CACHE_BY_KEY"
nombre: "Clear repository cache by key"
familia: "Repositorios"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Vaciar la caché de Actions por clave"
---

# Vaciar la caché de Actions por clave

Tool `GITHUB_CLEAR_REPOSITORY_CACHE_BY_KEY` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CLEAR_REPOSITORY_CACHE_BY_KEY`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Borra las cachés de GitHub Actions que coincidan con `key` y, opcionalmente, con `ref`. La operación tiene éxito aunque no encuentre ninguna caché. `ref` debe ir cualificado (`refs/heads/main`, `refs/pull/12/merge`). No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CLEAR_REPOSITORY_CACHE_BY_KEY
label: Vaciar la caché de Actions por clave
submit: Ejecutar
description: Borra las cachés de Actions de un repositorio que coincidan con una clave.
result: notice
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: key
  label: Clave de caché
  placeholder: Linux-node-abc123
  required: true
- key: ref
  label: Referencia (refs/heads/...)
  placeholder: refs/heads/main
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Elimina cachés reales del repositorio; la siguiente ejecución tendrá que regenerarlas. No se ejecutó durante la documentación.
