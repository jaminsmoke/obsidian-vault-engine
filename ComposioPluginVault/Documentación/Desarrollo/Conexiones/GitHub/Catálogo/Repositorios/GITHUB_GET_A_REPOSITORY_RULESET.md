---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_RULESET"
nombre: "Ver un ruleset del repositorio"
familia: "Repositorios"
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
  - "Ver un ruleset del repositorio"
---

# Ver un ruleset del repositorio

Tool `GITHUB_GET_A_REPOSITORY_RULESET` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_RULESET`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Los rulesets solo existen en repositorios públicos o con GitHub Pro; en uno privado sin plan la API responde 403 al crearlos. Los ids son por repositorio, así que no se reutilizan.

Devuelve un ruleset por su id, con reglas, condiciones y actores que se lo saltan.

> [!note] Respuesta verificada
> En un repositorio público de prueba con el ruleset `proteccion-main` (id `28924689`) devuelve `enforcement: "active"`, `rules: [{"type":"deletion"},{"type":"non_fast_forward"}]` y `current_user_can_bypass: "never"`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_A_REPOSITORY_RULESET
label: Ver un ruleset del repositorio
description: Devuelve un ruleset por su id, con reglas, condiciones y actores que se lo saltan.
submit: Ver ruleset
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
  - key: ruleset_id
    label: "Id del ruleset"
    required: true
    placeholder: "28924689"
```
