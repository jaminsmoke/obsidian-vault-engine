---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SECRETS_FOR_THE_AUTHENTICATED_USER"
nombre: "Secretos de Codespaces"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Secretos de la cuenta"
---
# Secretos de Codespaces

Tool `GITHUB_LIST_SECRETS_FOR_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SECRETS_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `secrets: []`, `total_count: 0`: la cuenta no tiene secretos de Codespaces.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los secretos cifrados de Codespaces del usuario. La cuenta está vacía.

```composio
type: value
tool: GITHUB_LIST_SECRETS_FOR_THE_AUTHENTICATED_USER
label: "Secretos"
path: "total_count"
format: number
refresh: manual
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_SECRETS_FOR_THE_AUTHENTICATED_USER
label: "Nombres de secretos"
path: "secrets"
limit: 20
item: "{{name}}"
empty: "La cuenta no tiene secretos de Codespaces."
refresh: open
```
