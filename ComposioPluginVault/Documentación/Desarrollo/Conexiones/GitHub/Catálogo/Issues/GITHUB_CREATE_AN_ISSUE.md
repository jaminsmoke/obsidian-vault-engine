---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_AN_ISSUE"
nombre: "Create an issue"
familia: "Issues"
tipo: "escritura"
bloque_recomendado:
  - button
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
  - "Crear issue"
---

# Crear issue

Tool `GITHUB_CREATE_AN_ISSUE` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_AN_ISSUE`
- **Familia**: Repositorios
- **Bloques compatibles**: `button`, `form`, `actions`
- **Recomendado**: `button` con variables de nota, `form` cuando los campos se rellenan
- **Limitaciones**: Escritura: permiso global más confirmación con los argumentos. `owner` y `repo` van en `args`; en el formulario pueden ir como `default`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Con variables de la nota

El título sale de la nota y el cuerpo de la selección, con `insert: end` para guardar el resultado al final.

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue desde esta nota
description: Usa el título y la selección de la nota actual.
confirm: true
variant: primary
result: notice
successMessage: Issue creado.
id: issue
insert: end
args:
  owner: jaminsmoke
  repo: Freemings
  title: "{{title}}"
  body: "{{selection}}"
```

## Con formulario

```composio
type: form
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue
description: Título y cuerpo desde un formulario.
result: notice
successMessage: Issue creado.
insert: end
fields:
  - key: owner
    label: Propietario
    default: jaminsmoke
    required: true
  - key: repo
    label: Repositorio
    default: Freemings
  - key: title
    label: Título
    placeholder: Qué quieres resolver
    required: true
  - key: body
    label: Cuerpo
    type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool.

---
← [[GitHub]] · [[GITHUB_GET_A_REPOSITORY|Repositorio]] →

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_CREATE_AN_ISSUE
  result: notice
  args:
    owner: jaminsmoke
    repo: Freemings
    title: '{{title}}'
    body: '{{selection}}'
  confirm: true
```
