---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_DEPLOYMENT_BRANCH_POLICY"
nombre: "Borrar una política de ramas de despliegue"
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
  - "Borrar una política de ramas de despliegue"
---

# Borrar una política de ramas de despliegue

Tool `GITHUB_DELETE_DEPLOYMENT_BRANCH_POLICY` · escritura · Ramas.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_DEPLOYMENT_BRANCH_POLICY`
- **Familia**: Ramas
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Al quedarse sin políticas, el entorno puede aceptar cualquier rama o ninguna según su configuración; el id se obtiene de la lista de políticas del entorno.

Elimina una política de despliegue concreta de un entorno.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_DEPLOYMENT_BRANCH_POLICY
label: Borrar una política de ramas de despliegue
description: Elimina una política de despliegue concreta de un entorno.
submit: Borrar política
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
```

> [!danger] Escritura
> Destructiva para el control de despliegues: deja el entorno sin esa restricción. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
