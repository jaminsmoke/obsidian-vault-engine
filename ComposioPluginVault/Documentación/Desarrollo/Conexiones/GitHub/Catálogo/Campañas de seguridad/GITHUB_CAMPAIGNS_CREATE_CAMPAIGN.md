---
tags:
  - composio
  - github-tool
slug: "GITHUB_CAMPAIGNS_CREATE_CAMPAIGN"
nombre: "Crear una campaña de seguridad"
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
  - "Crear una campaña de seguridad"
---

# Crear una campaña de seguridad

Tool `GITHUB_CAMPAIGNS_CREATE_CAMPAIGN` · escritura · Campañas de seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CAMPAIGNS_CREATE_CAMPAIGN`
- **Familia**: Campañas de seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: exige ser propietario o responsable de seguridad de la organización y las escrituras están desactivadas en la cuenta de prueba. `managers`, `team_managers` y `code_scanning_alerts` son listas y van en `args`; `generate_issues` puede abrir issues en los repositorios de la campaña, por eso conviene dejarlo apagado hasta revisar el alcance.

Crea una campaña de seguridad con nombre, descripción y fecha de cierre.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CAMPAIGNS_CREATE_CAMPAIGN
label: Crear una campaña de seguridad
description: Crea una campaña con su fecha de cierre y sus responsables.
submit: Crear campaña
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: name
    label: "Nombre"
    required: true
    placeholder: "Revisión de dependencias"
  - key: description
    label: "Descripción"
    type: textarea
    required: true
  - key: ends_at
    label: "Fecha de cierre"
    type: date
    required: true
args:
  managers: ["jaminsmoke"]
  generate_issues: false
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y rol de propietario o responsable de seguridad de la organización. Con `generate_issues: true` abre issues en los repositorios afectados. No se ejecutó durante la documentación.
