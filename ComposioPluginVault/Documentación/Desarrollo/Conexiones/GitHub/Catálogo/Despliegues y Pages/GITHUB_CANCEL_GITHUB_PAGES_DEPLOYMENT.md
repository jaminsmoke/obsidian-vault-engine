---
tags:
  - composio
  - github-tool
slug: "GITHUB_CANCEL_GITHUB_PAGES_DEPLOYMENT"
nombre: "Cancelar un despliegue de Pages"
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
  - "Cancelar un despliegue de Pages"
---

# Cancelar un despliegue de Pages

Tool `GITHUB_CANCEL_GITHUB_PAGES_DEPLOYMENT` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CANCEL_GITHUB_PAGES_DEPLOYMENT`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación.

Cancela un despliegue de Pages en curso.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CANCEL_GITHUB_PAGES_DEPLOYMENT
label: Cancelar un despliegue de Pages
description: Cancela un despliegue de Pages en curso.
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
  - key: pages_deployment_id
    label: "Id del despliegue"
    required: true
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> El despliegue queda cancelado y el sitio se queda como estaba.
