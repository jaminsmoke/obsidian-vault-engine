---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPOSITORY_DISPATCH_EVENT"
nombre: "Create a repository dispatch event"
familia: "Repositorios"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Crear un evento dispatch"
---

# Crear un evento dispatch

Tool `GITHUB_CREATE_A_REPOSITORY_DISPATCH_EVENT` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPOSITORY_DISPATCH_EVENT`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Lanza workflows o webhooks que escuchen `repository_dispatch`. `event_type` admite hasta 100 caracteres; `client_payload` es un JSON con un máximo de 10 propiedades de primer nivel. Devuelve `204` sin cuerpo. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_A_REPOSITORY_DISPATCH_EVENT
label: Crear un evento dispatch
submit: Ejecutar
description: Dispara un evento repository_dispatch en el repositorio indicado.
result: notice
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: event_type
  label: Tipo de evento
  placeholder: build-docs
  required: true
- key: client_payload
  label: Payload (JSON)
  type: textarea
  placeholder: '{"ref": "main"}'
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. El evento puede ejecutar workflows reales del repositorio. No se ejecutó durante la documentación.
