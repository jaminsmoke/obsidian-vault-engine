---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_CONTEXTUAL_INFORMATION_FOR_A_USER"
nombre: "Contexto de un usuario"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Contexto de perfil"
---
# Contexto de un usuario

Tool `GITHUB_GET_CONTEXTUAL_INFORMATION_FOR_A_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_CONTEXTUAL_INFORMATION_FOR_A_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 1 contexto: «Member of @SiberIA-Solutions» con icono `organization`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Devuelve las tarjetas de contexto que GitHub muestra al pasar el ratón por el usuario (organización, repositorio, issue…).

```composio
type: list
tool: GITHUB_GET_CONTEXTUAL_INFORMATION_FOR_A_USER
label: "Contexto"
path: "contexts"
limit: 20
item: "{{message}}"
empty: "Sin contexto para este usuario."
refresh: open
args:
  username: "jaminsmoke"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_GET_CONTEXTUAL_INFORMATION_FOR_A_USER
label: "Consultar contexto"
args:
  username: "jaminsmoke"
```
