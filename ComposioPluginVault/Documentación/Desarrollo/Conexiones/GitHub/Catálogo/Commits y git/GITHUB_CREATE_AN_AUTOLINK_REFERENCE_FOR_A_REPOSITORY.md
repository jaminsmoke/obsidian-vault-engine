---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_AN_AUTOLINK_REFERENCE_FOR_A_REPOSITORY"
nombre: "Crear una referencia autolink"
familia: "Commits y git"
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
  - "Crear una referencia autolink"
---

# Crear una referencia autolink

Tool `GITHUB_CREATE_AN_AUTOLINK_REFERENCE_FOR_A_REPOSITORY` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_AN_AUTOLINK_REFERENCE_FOR_A_REPOSITORY`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. `key_prefix` debe ser único en el repositorio y `url_template` incluye `<num>` donde va el número; `is_alphanumeric` permite letras en la referencia.

Crea una regla que convierte referencias como `TICKET-123` en enlaces.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_AN_AUTOLINK_REFERENCE_FOR_A_REPOSITORY
label: Crear una referencia autolink
description: Crea una regla que convierte referencias como `TICKET-123` en enlaces.
submit: Crear autolink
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
  - key: key_prefix
    label: "Prefijo"
    required: true
    default: "TICKET-"
  - key: url_template
    label: "Plantilla de URL"
    required: true
    default: "https://example.com/tickets/<num>"
  - key: is_alphanumeric
    label: "Permitir letras"
    type: checkbox
    default: "true"
```

> [!warning] Escritura
> Añade una regla de enlace que se aplica a todo el texto del repositorio. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
