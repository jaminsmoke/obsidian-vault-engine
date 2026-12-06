---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_SECRETS_WITHOUT_DECRYPTING"
nombre: "List repository secrets without decrypting"
familia: "Repositorios"
tipo: "lectura"
bloque_recomendado:
  - table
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
  - "Secretos del repositorio sin descifrar"
---

# Secretos del repositorio sin descifrar

Tool `GITHUB_LIST_REPOSITORY_SECRETS_WITHOUT_DECRYPTING` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_SECRETS_WITHOUT_DECRYPTING`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table`
- **Limitaciones**: Puede estar vacío si no hay secretos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: table
tool: GITHUB_LIST_REPOSITORY_SECRETS_WITHOUT_DECRYPTING
path: secrets
label: Secretos
limit: 10
empty: Sin secretos.
refresh: manual
columns:
  - label: Nombre
    path: name
  - label: Actualizado
    path: updated_at
    format: relative
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 10
```
