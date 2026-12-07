---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_START_FOR_ORG"
nombre: "Iniciar una migración de organización"
familia: "Notificaciones y social"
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
  - "Iniciar una migración de organización"
---

# Iniciar una migración de organización

Tool `GITHUB_MIGRATIONS_START_FOR_ORG` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_START_FOR_ORG`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`, como en las lecturas de migración. `repositories` va en `args`; `lock_repositories` deja los repositorios en solo lectura durante la exportación.

Inicia la exportación de repositorios de una organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MIGRATIONS_START_FOR_ORG
label: Iniciar una migración de organización
description: Inicia la exportación de repositorios de una organización.
submit: Iniciar migración
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
args:
  repositories:
    - dehesa-official-plugins
  lock_repositories: false
```

> [!warning] Escritura
> Exporta el contenido de los repositorios y puede bloquearlos temporalmente. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
