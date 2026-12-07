---
tags:
  - composio
  - github-tool
slug: "GITHUB_COPILOT_SPACES_CREATE_FOR_ORG"
nombre: "Crear Space de la organización"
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
  - "Crear Space de la organización"
---

# Crear Space de la organización

Tool `GITHUB_COPILOT_SPACES_CREATE_FOR_ORG` · escritura · Copilot.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_COPILOT_SPACES_CREATE_FOR_ORG`
- **Familia**: Copilot
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere suscripción de Copilot y rol de administración en la organización; la cuenta de prueba no cumple los requisitos, así que no se ejecutó. `resources_attributes` va en `args` si se quieren adjuntar recursos al crear.

Crea un Copilot Space compartido en la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_COPILOT_SPACES_CREATE_FOR_ORG
label: Crear Space de la organización
description: Crea un Copilot Space compartido en la organización.
submit: Ejecutar
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: SiberIA-Solutions
  - key: name
    label: "Nombre"
    required: true
    default: Documentación
  - key: description
    label: "Descripción"
    type: textarea
  - key: base_role
    label: "Rol base"
    type: select
    default: reader
    options:
      - "reader"
      - "writer"
      - "admin"
      - "no_access"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
