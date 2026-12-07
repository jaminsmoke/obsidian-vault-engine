---
tags:
  - composio
  - github-tool
slug: "GITHUB_CHECK_ORGANIZATION_MEMBERSHIP_FOR_USER"
nombre: "Comprobar si una cuenta pertenece a la organización"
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
  - "Comprobar si una cuenta pertenece a la organización"
---

# Comprobar si una cuenta pertenece a la organización

Tool `GITHUB_CHECK_ORGANIZATION_MEMBERSHIP_FOR_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CHECK_ORGANIZATION_MEMBERSHIP_FOR_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: El 204 sin cuerpo se traduce a `is_member: true`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_CHECK_ORGANIZATION_MEMBERSHIP_FOR_USER
label: Comprobar si una cuenta pertenece a la organización
refresh: manual
props:
  - path: is_member
    label: "¿Es miembro?"
  - path: status_code
    label: "Código HTTP"
args:
  org: "SiberIA-Solutions"
  username: "jaminsmoke"
```
