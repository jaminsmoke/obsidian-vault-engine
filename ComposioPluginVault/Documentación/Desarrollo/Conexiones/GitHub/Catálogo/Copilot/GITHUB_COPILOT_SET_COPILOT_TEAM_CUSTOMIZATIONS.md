---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SET_COPILOT_TEAM_CUSTOMIZATIONS"
nombre: "Personalizar Copilot para un equipo"
familia: "Copilot"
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
  - "Personalizar Copilot para un equipo"
---

# Personalizar Copilot para un equipo

Tool `GITHUB_COPILOT_SET_COPILOT_TEAM_CUSTOMIZATIONS` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SET_COPILOT_TEAM_CUSTOMIZATIONS`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. `pluginAssignments` y `extraKnownMarketplaces` van en `args`.

Fija los plugins y mercados que ve el equipo en Copilot.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SET_COPILOT_TEAM_CUSTOMIZATIONS
label: Personalizar Copilot para un equipo
description: Fija los plugins y mercados que ve el equipo en Copilot.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: team_slug
    label: "Equipo"
    required: true
    default: core
args:
  pluginAssignments: []
  extraKnownMarketplaces: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
