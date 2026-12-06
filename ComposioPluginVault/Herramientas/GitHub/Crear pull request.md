---
tags:
  - composio
  - herramientas
  - github
---

# Crear pull request

Parte de [[GitHub]].

```composio
type: form
tool: GITHUB_CREATE_A_PULL_REQUEST
label: Crear pull request
submit: Crear PR
description: "Abre un PR en jaminsmoke/Freemings. La rama head ya debe existir."
fields:
  - key: title
    label: Título
    required: true
  - key: head
    label: Rama origen
    placeholder: feature/mi-cambio
    required: true
  - key: base
    label: Rama destino
    default: main
    required: true
  - key: body
    label: Descripción
    type: textarea
  - key: draft
    label: Borrador
    type: checkbox
args:
  owner: jaminsmoke
  repo: Freemings
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool.
