---
tags:
  - composio
  - github-tool
slug: "GITHUB_IS_REPOSITORY_STARRED_BY_THE_USER"
nombre: "Comprobar si un repositorio está destacado"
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
  - "Comprobar si un repositorio está destacado"
---

# Comprobar si un repositorio está destacado

Tool `GITHUB_IS_REPOSITORY_STARRED_BY_THE_USER` · lectura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_IS_REPOSITORY_STARRED_BY_THE_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo responde con éxito si el repositorio está destacado; si no lo está, la API devuelve 404 y la tool lo propaga como error.

Comprueba si la cuenta ha destacado el repositorio indicado.

> [!note] Respuesta verificada
> Con `jaminsmoke/PersonalBar` destacado devuelve `details: "Action executed successfully"`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_IS_REPOSITORY_STARRED_BY_THE_USER
label: Comprobar si un repositorio está destacado
description: Comprueba si la cuenta ha destacado el repositorio indicado.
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
