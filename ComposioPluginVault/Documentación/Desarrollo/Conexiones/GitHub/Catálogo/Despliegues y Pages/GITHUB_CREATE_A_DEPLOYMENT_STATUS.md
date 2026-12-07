---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_DEPLOYMENT_STATUS"
nombre: "Crear estado de un despliegue"
familia: "Despliegues y Pages"
tipo: "escritura"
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
  - "Crear estado de un despliegue"
---

# Crear estado de un despliegue

Tool `GITHUB_CREATE_A_DEPLOYMENT_STATUS` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_DEPLOYMENT_STATUS`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Añade un estado al despliegue para que aparezca en el historial del entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_DEPLOYMENT_STATUS
label: Crear estado de un despliegue
description: Añade un estado al despliegue para que aparezca en el historial del entorno.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: jaminsmoke
  - key: repo
    label: "Repositorio"
    required: true
    default: PersonalBar
  - key: deployment_id
    label: "Id del despliegue"
    type: number
    required: true
    default: 6077340196
  - key: state
    label: "Estado"
    type: select
    default: success
    options:
      - "error"
      - "failure"
      - "inactive"
      - "in_progress"
      - "queued"
      - "pending"
      - "success"
  - key: description
    label: "Descripción"
  - key: environment_url
    label: "URL del entorno"
    placeholder: "https://jaminsmoke.github.io/PersonalBar/"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
