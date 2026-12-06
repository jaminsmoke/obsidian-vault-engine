---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GIST"
nombre: "Detalle de un gist"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Gist"
---
# Detalle de un gist

Tool `GITHUB_GET_GIST` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GIST`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `67c8397a…`: «Audit des prompts & skills du PR Gateway forgebot-ui», 1 archivo, 0 comentarios, 1 revisión, `public: true`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Ficha completa de un gist ajeno o propio: descripción, archivos, comentarios e historial.

```composio
type: fields
tool: GITHUB_GET_GIST
label: "Gist"
refresh: manual
args:
  gist_id: "67c8397ab64ca4005e001d33561d7523"
props:
- path: "description"
  label: "Descripción"
- path: "html_url"
  label: "Abrir"
  format: link
- path: "comments"
  label: "Comentarios"
  format: number
- path: "created_at"
  label: "Creado"
  format: date
- path: "history.0.version"
  label: "Revisión"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: value
tool: GITHUB_GET_GIST
label: "Comentarios"
path: "comments"
format: number
refresh: manual
args:
  gist_id: "67c8397ab64ca4005e001d33561d7523"
```
