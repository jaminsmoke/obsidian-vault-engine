---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_AUTOLINK_REFERENCE_OF_A_REPOSITORY"
nombre: "Ver un autolink del repositorio"
familia: "Commits y git"
tipo: "lectura"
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
  - "Ver un autolink del repositorio"
---

# Ver un autolink del repositorio

Tool `GITHUB_GET_AN_AUTOLINK_REFERENCE_OF_A_REPOSITORY` · lectura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_AUTOLINK_REFERENCE_OF_A_REPOSITORY`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; la rama debe tener protección de rama configurada
- **Limitaciones**: El `autolink_id` es numérico y propio de cada repositorio; con un id de otro repositorio responde 404. Hace falta administración para crearlos, no para leerlos.

Devuelve un autolink configurado en el repositorio, que convierte prefijos como `TICKET-123` en enlaces.

> [!note] Respuesta verificada
> Con un autolink `TICKET-` creado en el repositorio devuelve `{ "id": 19863909, "key_prefix": "TICKET-", "url_template": "https://example.com/issues/<num>", "is_alphanumeric": false }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_AN_AUTOLINK_REFERENCE_OF_A_REPOSITORY
label: Ver un autolink del repositorio
description: Devuelve un autolink configurado en el repositorio, que convierte prefijos como `TICKET-123` en enlaces.
submit: Ver autolink
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: autolink_id
    label: "Id del autolink"
    required: true
    default: "19863909"
```
