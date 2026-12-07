---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_A_REPOSITORY_RULE_SUITE"
nombre: "Ver una evaluación de reglas del repositorio"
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
  - "Ver una evaluación de reglas del repositorio"
---

# Ver una evaluación de reglas del repositorio

Tool `GITHUB_GET_A_REPOSITORY_RULE_SUITE` · lectura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_A_REPOSITORY_RULE_SUITE`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Hace falta un ruleset activo y un push posterior: el `rule_suite_id` lo genera GitHub al evaluar. En repositorios privados sin Pro no hay rulesets.

Devuelve la evaluación de rulesets que GitHub hizo sobre un push.

> [!note] Respuesta verificada
> Con `jaminsmoke/composio-public` y `rule_suite_id: 5632630261` devuelve `actor_name`, `before_sha`, `after_sha`, `ref` y la hora del push.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_A_REPOSITORY_RULE_SUITE
label: Ver una evaluación de reglas del repositorio
description: Devuelve la evaluación de rulesets que GitHub hizo sobre un push.
submit: Ver evaluación
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "composio-public"
  - key: rule_suite_id
    label: "ID de la evaluación"
    type: number
    required: true
    default: 5632630261

```
