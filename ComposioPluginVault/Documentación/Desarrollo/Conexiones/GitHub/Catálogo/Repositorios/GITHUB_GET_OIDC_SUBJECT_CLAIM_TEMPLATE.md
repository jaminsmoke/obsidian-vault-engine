---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_OIDC_SUBJECT_CLAIM_TEMPLATE"
nombre: "Customize OIDC subject claim template"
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
  - "Plantilla de subject OIDC"
---

# Plantilla de subject OIDC

Tool `GITHUB_GET_OIDC_SUBJECT_CLAIM_TEMPLATE` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_OIDC_SUBJECT_CLAIM_TEMPLATE`
- **Familia**: Repositorios
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Limitaciones**: Requiere permisos de administración del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: value
tool: GITHUB_GET_OIDC_SUBJECT_CLAIM_TEMPLATE
path: sub_claim_prefix
label: Prefijo del subject
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
