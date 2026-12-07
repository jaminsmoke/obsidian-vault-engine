---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED_TO_ISSUE"
nombre: "Comprobar si un usuario puede asignarse"
familia: "Issues"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Comprobar si un usuario puede asignarse"
---
# Comprobar si un usuario puede asignarse

Tool `GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED_TO_ISSUE` · lectura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED_TO_ISSUE`
- **Familia**: Issues
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `value`
- **Datos verificados**: `status_code: 204` para `jaminsmoke` en `jaminsmoke/hibernation-harness#1` y `404` para `jaminsmoke` y `abhishekpatil4` en `ComposioHQ/composio#5716`; la tool no devuelve cuerpo, solo el código.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Comprueba si una cuenta tiene permiso para que se le asigne un issue concreto. 204 significa que sí; 404, que no.

```composio
type: value
tool: GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED_TO_ISSUE
path: status_code
label: ¿Puede asignarse?
format: number
refresh: manual
args:
  owner: jaminsmoke
  repo: hibernation-harness
  issue_number: 1
  assignee: jaminsmoke
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: form
tool: GITHUB_CHECK_IF_USER_CAN_BE_ASSIGNED_TO_ISSUE
label: Comprobar asignación
description: Escribe el issue y la cuenta que quieres comprobar.
submit: Comprobar
fields:
- key: owner
  label: Propietario
  default: ComposioHQ
  required: true
- key: repo
  label: Repositorio
  default: composio
  required: true
- key: issue_number
  label: Número de issue
  type: number
  default: 5716
  required: true
- key: assignee
  label: Cuenta
  default: abhishekpatil4
  required: true
```
