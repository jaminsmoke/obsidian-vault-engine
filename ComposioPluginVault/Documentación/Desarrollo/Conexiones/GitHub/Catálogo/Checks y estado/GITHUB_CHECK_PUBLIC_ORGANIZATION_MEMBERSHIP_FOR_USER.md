---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_PUBLIC_ORGANIZATION_MEMBERSHIP_FOR_USER"
nombre: "Comprobar la pertenencia pública a la organización"
familia: "Checks y estado"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Comprobar la pertenencia pública a la organización"
---

# Comprobar la pertenencia pública a la organización

Tool `GITHUB_CHECK_PUBLIC_ORGANIZATION_MEMBERSHIP_FOR_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_PUBLIC_ORGANIZATION_MEMBERSHIP_FOR_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Solo mira la pertenencia pública; alguien puede ser miembro y no aparecer como público.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_CHECK_PUBLIC_ORGANIZATION_MEMBERSHIP_FOR_USER
label: Comprobar la pertenencia pública a la organización
refresh: manual
props:
  - path: is_public_member
    label: "¿Miembro público?"
  - path: message
    label: "Mensaje"
args:
  org: "SiberIA-Solutions"
  username: "jaminsmoke"
```
