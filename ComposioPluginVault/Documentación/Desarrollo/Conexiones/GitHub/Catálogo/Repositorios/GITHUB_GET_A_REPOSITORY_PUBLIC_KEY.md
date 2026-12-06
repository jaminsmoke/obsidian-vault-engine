---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_PUBLIC_KEY"
nombre: "Get a repository public key"
familia: "Repositorios"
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
  - "Clave pública de Actions del repositorio"
---

# Clave pública de Actions del repositorio

Tool `GITHUB_GET_A_REPOSITORY_PUBLIC_KEY` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_PUBLIC_KEY`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: La clave solo sirve para cifrar secretos de Actions de este repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_A_REPOSITORY_PUBLIC_KEY
path: key_id
label: ID de la clave pública
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
