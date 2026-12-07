---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_START_FOR_AUTHENTICATED_USER"
nombre: "Iniciar una migración del usuario"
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
  - "Iniciar una migración del usuario"
---

# Iniciar una migración del usuario

Tool `GITHUB_MIGRATIONS_START_FOR_AUTHENTICATED_USER` · escritura · Notificaciones y social.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_START_FOR_AUTHENTICATED_USER`
- **Familia**: Notificaciones y social
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `button` con la lista en `args`: el formulario no puede enviar arrays
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y la cuenta no tiene migraciones. `repositories` es una lista de nombres y va en `args`; los `exclude_*` y `lock_repositories` también, porque son booleanos y listas fuera del formulario.

Inicia la exportación de repositorios de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: button
tool: GITHUB_MIGRATIONS_START_FOR_AUTHENTICATED_USER
label: Iniciar una migración del usuario
description: Inicia la exportación de repositorios de la cuenta autenticada.
confirm: true
variant: primary
result: notice
args:
  repositories:
    - PersonalBar
  lock_repositories: false
```

> [!warning] Escritura
> Genera un archivo con el contenido de los repositorios y, con `lock_repositories`, los bloquea mientras dura la exportación. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
