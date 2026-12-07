---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPOSITORY_WEBHOOK"
nombre: "Crear un webhook de repositorio"
familia: "Webhooks"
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
  - "Crear un webhook de repositorio"
---

# Crear un webhook de repositorio

Tool `GITHUB_CREATE_A_REPOSITORY_WEBHOOK` · escritura · Webhooks.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPOSITORY_WEBHOOK`
- **Familia**: Webhooks
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba. Exige permisos de administración sobre el repositorio y una URL pública que GitHub pueda alcanzar; si no responde, el webhook queda creado pero fallará en cada entrega. `events` y `active` van en `args` porque el formulario envía texto, y el secreto no se pone en el formulario.

Crea un webhook en un repositorio para enviar eventos a una URL.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_REPOSITORY_WEBHOOK
label: Crear un webhook de repositorio
description: Crea un webhook en un repositorio para enviar eventos a una URL.
submit: Crear webhook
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
  - key: config__url
    label: "URL de destino"
    required: true
  - key: name
    label: "Nombre"
    default: "web"
args:
  events:
    - push
  active: true
```

> [!warning] Escritura
> Crea una configuración permanente que enviará eventos y datos del repositorio a una URL externa. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
