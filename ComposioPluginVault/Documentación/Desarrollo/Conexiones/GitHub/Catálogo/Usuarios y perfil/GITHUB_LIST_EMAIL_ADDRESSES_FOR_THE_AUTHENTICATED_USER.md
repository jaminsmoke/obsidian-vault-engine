---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_EMAIL_ADDRESSES_FOR_THE_AUTHENTICATED_USER"
nombre: "Correos de la cuenta"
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
  - "Correos"
---
# Correos de la cuenta

Tool `GITHUB_LIST_EMAIL_ADDRESSES_FOR_THE_AUTHENTICATED_USER` · lectura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_EMAIL_ADDRESSES_FOR_THE_AUTHENTICATED_USER`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `list`, `table`, `timeline`, `value`, `fields`, `button`, `actions`
- **Recomendado**: `fields`
- **Datos verificados**: 2 correos: `usuario-02@example.com` (principal, verificado, privado) y `80690017+jaminsmoke@users.noreply.github.com` (verificado, sin visibilidad).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Lista los correos asociados al token, con marcas de principal y verificado.

```composio
type: table
tool: GITHUB_LIST_EMAIL_ADDRESSES_FOR_THE_AUTHENTICATED_USER
label: "Correos de la cuenta"
path: "emails"
limit: 20
refresh: open
columns:
- path: "email"
  label: "Correo"
- path: "primary"
  label: "Principal"
  format: boolean
- path: "verified"
  label: "Verificado"
  format: boolean
- path: "visibility"
  label: "Visibilidad"
```

## Ejemplo compatible

Segunda forma de pintar la misma tool, con los mismos datos.

```composio
type: list
tool: GITHUB_LIST_EMAIL_ADDRESSES_FOR_THE_AUTHENTICATED_USER
label: "Correos en lista"
path: "emails"
limit: 20
item: "{{email}}"
refresh: open
```
