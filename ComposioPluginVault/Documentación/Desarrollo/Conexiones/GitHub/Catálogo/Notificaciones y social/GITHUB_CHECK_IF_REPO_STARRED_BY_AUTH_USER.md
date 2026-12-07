---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_REPO_STARRED_BY_AUTH_USER"
nombre: "Comprobar si el usuario destaca un repositorio (variante)"
familia: "Notificaciones y social"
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
  - "Comprobar si el usuario destaca un repositorio (variante)"
---

# Comprobar si el usuario destaca un repositorio (variante)

Tool `GITHUB_CHECK_IF_REPO_STARRED_BY_AUTH_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_REPO_STARRED_BY_AUTH_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El endpoint es el mismo: 404 cuando no está destacado. La diferencia entre las dos tools está solo en el nombre y los argumentos.

Comprueba si la cuenta autenticada ha destacado el repositorio, igual que su pareja.

> [!note] Respuesta verificada
> Con `jaminsmoke/PersonalBar` destacado devuelve `details: "Action executed successfully"`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CHECK_IF_REPO_STARRED_BY_AUTH_USER
label: Comprobar si el usuario destaca un repositorio (variante)
description: Comprueba si la cuenta autenticada ha destacado el repositorio, igual que su pareja.
submit: Comprobar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"

```
