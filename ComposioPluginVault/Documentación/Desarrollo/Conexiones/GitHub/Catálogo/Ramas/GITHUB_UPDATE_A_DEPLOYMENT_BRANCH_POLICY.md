---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_A_DEPLOYMENT_BRANCH_POLICY"
nombre: "Actualizar una política de ramas de despliegue"
familia: "Ramas"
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
  - "Actualizar una política de ramas de despliegue"
---

# Actualizar una política de ramas de despliegue

Tool `GITHUB_UPDATE_A_DEPLOYMENT_BRANCH_POLICY` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_A_DEPLOYMENT_BRANCH_POLICY`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo cambia el patrón; el entorno y el id deben existir. Un patrón demasiado amplio abre el despliegue a ramas no revisadas.

Cambia el patrón de una política de despliegue de un entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_A_DEPLOYMENT_BRANCH_POLICY
label: Actualizar una política de ramas de despliegue
description: Cambia el patrón de una política de despliegue de un entorno.
submit: Guardar política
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
  - key: environment_name
    label: "Entorno"
    required: true
    default: "production"
  - key: branch_policy_id
    label: "ID de la política"
    type: number
    required: true
  - key: name
    label: "Patrón nuevo"
    required: true
    default: "release/*"
```

> [!warning] Escritura
> Puede ampliar qué ramas despliegan en el entorno. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
