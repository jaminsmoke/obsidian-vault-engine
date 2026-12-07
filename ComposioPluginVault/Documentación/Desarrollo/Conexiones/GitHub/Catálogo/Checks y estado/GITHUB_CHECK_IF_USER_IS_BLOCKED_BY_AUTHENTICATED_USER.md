---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER"
nombre: "Comprobar si un usuario está bloqueado"
familia: "Checks y estado"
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
  - "Comprobar si un usuario está bloqueado"
---

# Comprobar si un usuario está bloqueado

Tool `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Responde 204 sin cuerpo cuando **no** está bloqueado y 404 cuando sí lo está, así que un cuerpo vacío es la respuesta correcta, no un fallo.

Comprueba si la cuenta ha bloqueado a otro usuario.

> [!note] Respuesta verificada
> Con `username=torvalds` devuelve 204 y `{}`: la cuenta no lo tiene bloqueado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CHECK_IF_USER_IS_BLOCKED_BY_AUTHENTICATED_USER
label: Comprobar si un usuario está bloqueado
description: Comprueba si la cuenta ha bloqueado a otro usuario.
submit: Comprobar
result: notice
fields:
  - key: username
    label: "Usuario"
    required: true
    default: "torvalds"
```
