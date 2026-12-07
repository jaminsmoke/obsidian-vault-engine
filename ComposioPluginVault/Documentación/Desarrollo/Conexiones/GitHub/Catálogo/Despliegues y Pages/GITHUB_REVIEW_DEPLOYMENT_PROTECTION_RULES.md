---
tags:
  - composio
  - github-tool
slug: "GITHUB_REVIEW_DEPLOYMENT_PROTECTION_RULES"
nombre: "Revisar reglas de protección de un despliegue"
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
  - "Revisar reglas de protección de un despliegue"
---

# Revisar reglas de protección de un despliegue

Tool `GITHUB_REVIEW_DEPLOYMENT_PROTECTION_RULES` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REVIEW_DEPLOYMENT_PROTECTION_RULES`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita el id de una ejecución de Actions pendiente de aprobación.

Aprueba o rechaza la espera de un despliegue en un workflow.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_REVIEW_DEPLOYMENT_PROTECTION_RULES
label: Revisar reglas de protección de un despliegue
description: Aprueba o rechaza la espera de un despliegue en un workflow.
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
  - key: environment_name
    label: "Entorno"
    required: true
    default: github-pages
  - key: run_id
    label: "Id del workflow run"
    type: number
    required: true
  - key: state
    label: "Decisión"
    type: select
    default: approved
    options:
      - "approved"
      - "rejected"
  - key: comment
    label: "Comentario"
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
