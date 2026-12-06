---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_PUBLIC_KEY_FOR_ENCRYPTION"
nombre: "Retrieve repo public key for encryption"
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
  - "Clave pública de cifrado del repositorio"
---

# Clave pública de cifrado del repositorio

Tool `GITHUB_GET_REPOSITORY_PUBLIC_KEY_FOR_ENCRYPTION` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_PUBLIC_KEY_FOR_ENCRYPTION`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: La clave solo sirve para cifrar secretos de este repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_REPOSITORY_PUBLIC_KEY_FOR_ENCRYPTION
path: key_id
label: ID de la clave
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
