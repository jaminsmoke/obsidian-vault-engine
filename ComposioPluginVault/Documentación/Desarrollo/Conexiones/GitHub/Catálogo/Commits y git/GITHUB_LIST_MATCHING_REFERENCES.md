---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_MATCHING_REFERENCES"
nombre: "List matching references"
familia: "Commits y git"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "List matching references"
---

# List matching references

Tool `GITHUB_LIST_MATCHING_REFERENCES` · lectura · Commits y git.

## Ficha

- **Bloques compatibles**: `form`, `table`, `list`
- **Recomendado**: `form` con el prefijo que quieres explorar
- **Limitaciones**: `ref` es un prefijo, por ejemplo `heads/` para ramas o `tags/0.4` para tags.

## Consulta

```composio
type: form
tool: GITHUB_LIST_MATCHING_REFERENCES
label: Referencias que coinciden
submit: Consultar
description: Lista ramas o tags que empiezan por el prefijo.
fields:
  - key: owner
    label: Propietario
    default: jaminsmoke
    required: true
  - key: repo
    label: Repositorio
    default: obsidian-composio-tools
    required: true
  - key: ref
    label: Prefijo
    default: heads/
    required: true
```

## Ejemplo compatible

Acción alternativa para la misma tool.

```composio
type: actions
label: Acción compatible
description: Ejecuta la tool desde un botón.
buttons:
- label: Ejecutar
  tool: GITHUB_LIST_MATCHING_REFERENCES
  result: notice
  args:
    owner: jaminsmoke
    repo: obsidian-composio-tools
    ref: main
```
