---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPO_INVITATIONS_FOR_AUTH_USER"
nombre: "Listar mis invitaciones"
familia: "Colaboradores e invitaciones"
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
  - "Listar mis invitaciones"
---

# Listar mis invitaciones

Tool `GITHUB_LIST_REPO_INVITATIONS_FOR_AUTH_USER` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPO_INVITATIONS_FOR_AUTH_USER`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Solo invitaciones de repositorio de la cuenta autenticada; las de organización se consultan con otra tool.

Lista las invitaciones a repositorios pendientes para la cuenta autenticada.

> [!note] Respuesta verificada
> Devuelve `{ "invitations": [] }`: la cuenta no tiene invitaciones pendientes.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_LIST_REPO_INVITATIONS_FOR_AUTH_USER
label: Listar mis invitaciones
description: Lista las invitaciones a repositorios pendientes para la cuenta autenticada.
submit: Listar invitaciones
result: notice
fields:
  - key: per_page
    label: "Resultados por página"
    type: number
    default: "30"
```
