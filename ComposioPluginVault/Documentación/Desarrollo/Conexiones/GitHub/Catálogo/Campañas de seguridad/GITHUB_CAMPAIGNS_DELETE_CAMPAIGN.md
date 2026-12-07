---
tags:
  - composio
  - github-tool
slug: "GITHUB_CAMPAIGNS_DELETE_CAMPAIGN"
nombre: "Borrar una campaña de seguridad"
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
  - "Borrar una campaña de seguridad"
---

# Borrar una campaña de seguridad

Tool `GITHUB_CAMPAIGNS_DELETE_CAMPAIGN` · escritura · Campañas de seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CAMPAIGNS_DELETE_CAMPAIGN`
- **Familia**: Campañas de seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: exige ser propietario o responsable de seguridad de la organización. Es irreversible y no devuelve cuerpo.

Elimina una campaña de seguridad de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CAMPAIGNS_DELETE_CAMPAIGN
label: Borrar una campaña de seguridad
description: Elimina una campaña de seguridad de la organización.
submit: Borrar campaña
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
```

> [!danger] Escritura
> Destructiva: borra la campaña sin vuelta atrás. Requiere **Permitir acciones de escritura**, confirmación y rol de propietario o responsable de seguridad. No se ejecutó durante la documentación.
