---
tags:
  - composio
  - github-tool
slug: "GITHUB_CAMPAIGNS_UPDATE_CAMPAIGN"
nombre: "Editar una campaña de seguridad"
familia: "Campañas de seguridad"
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
  - "Editar una campaña de seguridad"
---

# Editar una campaña de seguridad

Tool `GITHUB_CAMPAIGNS_UPDATE_CAMPAIGN` · escritura · Campañas de seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CAMPAIGNS_UPDATE_CAMPAIGN`
- **Familia**: Campañas de seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: exige ser propietario o responsable de seguridad de la organización. `state` solo acepta `open` o `closed`, y `managers` y `team_managers` van en `args` porque son listas.

Cambia el estado, la fecha de cierre o los responsables de una campaña.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CAMPAIGNS_UPDATE_CAMPAIGN
label: Editar una campaña de seguridad
description: Cambia el estado, la fecha de cierre o los responsables.
submit: Guardar cambios
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: campaign_number
    label: "Número de campaña"
    type: number
    required: true
    default: 1
  - key: name
    label: "Nombre"
  - key: description
    label: "Descripción"
    type: textarea
  - key: ends_at
    label: "Fecha de cierre"
    type: date
  - key: state
    label: "Estado"
    type: select
    options:
      - open
      - closed
args:
  managers: ["jaminsmoke"]
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y rol de propietario o responsable de seguridad. Cerrar la campaña (`state: closed`) deja de aceptar alertas nuevas. No se ejecutó durante la documentación.
