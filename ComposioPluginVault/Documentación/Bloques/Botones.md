---
tags:
  - composio
  - bloques
---

# Botones

Parte de [[Bloques]].

> [!summary] Una acción con argumentos
> Ejecuta cualquier tool, de lectura o de escritura, con variables resueltas al pulsar.

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue desde esta nota
confirm: true
variant: primary
args:
  owner: jaminsmoke
  repo: freemings
  title: "{{title}}"
  body: "{{content}}"
```

## Campos

- `tool`: slug de la tool.
- `label`: texto del botón.
- `args`: argumentos; las cadenas resuelven variables.
- `confirm`: pide confirmación antes de ejecutar; por defecto en escritura.
- `variant`: `primary` o `danger`.
- `result`: `inline`, `notice` o `both`.
- `successMessage`: aviso personalizado.
- `id`: guarda el resultado para `{{value:id}}`.

## Insertar en la nota

- `insert: cursor` — pega el resultado donde esté el cursor de la nota activa.
- `insert: end` — lo añade al final de la nota del bloque.
- `insertFormat`: `json` (bloque de código, por defecto) o `text`.

## Escritura

Las tools con `createHint`, `updateHint` o `destructiveHint` están bloqueadas hasta activar **Permitir acciones de escritura** en Ajustes. Aun así, el bloque pide confirmación salvo que pongas `confirm: false`.

---
← [[Tablas]] · [[Bloques]] · [[Acciones]] →
