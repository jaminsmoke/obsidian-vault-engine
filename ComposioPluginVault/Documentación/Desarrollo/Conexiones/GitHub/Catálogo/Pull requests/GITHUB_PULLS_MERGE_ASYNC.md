---
tags:
  - composio
  - github-tool
slug: "GITHUB_PULLS_MERGE_ASYNC"
nombre: "Fusionar un PR de forma asíncrona"
familia: "Pull requests"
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
  - "Fusionar un PR de forma asíncrona"
---

# Fusionar un PR de forma asíncrona

Tool `GITHUB_PULLS_MERGE_ASYNC` · escritura · Pull requests.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_PULLS_MERGE_ASYNC`
- **Familia**: Pull requests
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Encola la fusión; si la rama tiene checks pendientes o conflictos, la petición se rechaza o queda en la cola. `bypass_rules: true` se salta las reglas de protección y debe ir en `args`.

Pone una fusión en cola con el método elegido y el mensaje de commit.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_PULLS_MERGE_ASYNC
label: Fusionar un PR de forma asíncrona
description: Pone una fusión en cola con el método elegido y el mensaje de commit.
submit: Fusionar PR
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
  - key: pull_number
    label: "Número de PR"
    type: number
    required: true
    default: 1
  - key: merge_method
    label: "Método"
    type: select
    options:
      - merge
      - squash
      - rebase
    required: true
    default: "squash"
  - key: commit_title
    label: "Título del commit"
  - key: commit_message
    label: "Mensaje"
    type: textarea
args:
  bypass_rules: false
  merge_action: default
```

> [!danger] Escritura
> Destructiva: escribe la fusión en la rama base; con `bypass_rules` ignora las protecciones. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
