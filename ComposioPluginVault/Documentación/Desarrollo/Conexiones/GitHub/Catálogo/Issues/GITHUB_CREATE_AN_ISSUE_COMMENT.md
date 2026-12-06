---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_AN_ISSUE_COMMENT"
nombre: "Create an issue comment"
familia: "Issues"
tipo: "escritura"
bloque_recomendado:
  - form
  - button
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
  - "Comentario"
---

# Comentario

Tool `GITHUB_CREATE_AN_ISSUE_COMMENT` · escritura · Issues.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_AN_ISSUE_COMMENT`
- **Familia**: Revisión
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con `owner`, `repo` e `issue_number` fijos y el cuerpo editable
- **Limitaciones**: Escritura: permiso global más confirmación con los argumentos. `issue_number` es un número entero y sirve tanto para issues como para pull requests.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

## Comentar con un formulario

```composio
type: form
tool: GITHUB_CREATE_AN_ISSUE_COMMENT
label: Comentar en issue o PR
description: Escribe el número y el cuerpo del comentario.
submit: Publicar comentario
result: notice
successMessage: Comentario publicado.
id: comentario
insert: end
fields:
  - key: owner
    label: Propietario
    default: jaminsmoke
    required: true
  - key: repo
    label: Repositorio
    default: Freemings
    required: true
  - key: issue_number
    label: Número de issue o PR
    type: number
    required: true
  - key: body
    label: Comentario
    type: textarea
    placeholder: Escribe el comentario
    required: true
```

## Comentar con el título de la nota

Para un comentario corto, el título de la nota puede ser el cuerpo. El número se cambia en `args`.

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE_COMMENT
label: Comentar con el título
confirm: true
result: notice
successMessage: Comentario publicado.
args:
  owner: jaminsmoke
  repo: Freemings
  issue_number: 1
  body: "{{title}}"
```


## Borrar el comentario creado

La creación guarda el `id` del comentario con `idPath`, y el botón de borrado lo reutiliza. Es la forma controlada de probar escritura: se crea y se elimina en la misma sesión.

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE_COMMENT
label: Crear comentario de prueba
confirm: true
result: notice
successMessage: Comentario creado.
id: comentarioId
idPath: id
args:
  owner: jaminsmoke
  repo: Freemings
  issue_number: 1
  body: "[prueba] Comentario temporal desde Obsidian."
```

```composio
type: button
tool: GITHUB_DELETE_ISSUE_COMMENT
label: Borrar el comentario de prueba
confirm: true
variant: danger
result: notice
successMessage: Comentario eliminado.
args:
  owner: jaminsmoke
  repo: Freemings
  comment_id: "{{value:comentarioId}}"
```

> [!tip] Sin rastro
> Si el borrado falla, el `id` sigue en memoria y puedes reintentarlo. Al recargar Obsidian se pierde, así que borra el comentario en la misma sesión.

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool.

---
← [[GitHub]] · [[GITHUB_LIST_REPOSITORY_ISSUES|Issues]] · [[GITHUB_LIST_PULL_REQUESTS|Pull requests]] →

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_CREATE_AN_ISSUE_COMMENT
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    issue_number: ''
    body: ''
  confirm: true
```
