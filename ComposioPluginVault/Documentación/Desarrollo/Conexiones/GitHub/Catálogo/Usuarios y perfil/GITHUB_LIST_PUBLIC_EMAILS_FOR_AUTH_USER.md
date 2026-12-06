---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_PUBLIC_EMAILS_FOR_AUTH_USER"
nombre: "Correos públicos"
familia: "Usuarios y perfil"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - list
  - table
  - timeline
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - chart
estado: "completado"
aliases:
  - "Correos públicos"
---
# Correos públicos

Tool `GITHUB_LIST_PUBLIC_EMAILS_FOR_AUTH_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_PUBLIC_EMAILS_FOR_AUTH_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: `details: []`: la cuenta no publica correos (el principal está en visibilidad privada).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Solo devuelve correos que la cuenta haya hecho públicos. En esta cuenta la lista viene vacía; una lista vacía es una respuesta válida.

```composio
type: list
tool: GITHUB_LIST_PUBLIC_EMAILS_FOR_AUTH_USER
label: "Correos públicos"
path: "details"
limit: 20
item: "{{email}}"
empty: "Sin correos públicos: la cuenta oculta el correo."
refresh: open
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: button
tool: GITHUB_LIST_PUBLIC_EMAILS_FOR_AUTH_USER
label: "Revisar correos públicos"
```
