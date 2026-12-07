---
tags:
  - composio
  - github-tool
slug: "GITHUB_ORGS_CHECK_MEMBERSHIP_FOR_USER"
nombre: "Comprobar la pertenencia a la organización"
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
  - "Comprobar la pertenencia a la organización"
---

# Comprobar la pertenencia a la organización

Tool `GITHUB_ORGS_CHECK_MEMBERSHIP_FOR_USER` · lectura · Checks y estado.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ORGS_CHECK_MEMBERSHIP_FOR_USER`
- **Familia**: Checks y estado
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Responde 204 sin cuerpo cuando la cuenta es miembro; la tool lo resume en un texto fijo.

> [!note] Respuesta verificada
> Responde 204 sin cuerpo cuando la cuenta es miembro; la tool lo resume en un texto fijo.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_ORGS_CHECK_MEMBERSHIP_FOR_USER
label: Comprobar la pertenencia a la organización
refresh: manual
props:
  - path: details
    label: "Respuesta"
args:
  org: "SiberIA-Solutions"
  username: "jaminsmoke"
```
