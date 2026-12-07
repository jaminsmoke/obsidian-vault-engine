---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_AN_ARTIFACT"
nombre: "Get an artifact"
familia: "Actions y workflows"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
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
  - "Artefacto"
---

# Consultar un artefacto

Tool `GITHUB_GET_AN_ARTIFACT` · lectura · Actions y workflows.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_AN_ARTIFACT`
- **Familia**: Actions y workflows
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: El artefacto de ejemplo (`capturas-diff`, 79.173 bytes) sigue vigente hasta 2027-03-03; `expired` pasa a `true` cuando GitHub lo borra y entonces la tool devuelve 404.

> [!note] Respuesta verificada
> El artefacto de ejemplo (capturas-diff, 79.173 bytes) sigue vigente hasta 2027-03-03; expired pasa a true cuando GitHub lo borra y entonces la tool devuelve 404.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_AN_ARTIFACT
label: Artefacto
refresh: manual
props:
  - path: name
    label: Nombre
  - path: size_in_bytes
    label: Bytes
  - path: digest
    label: Digest
  - path: expired
    label: Caducado
  - path: expires_at
    label: Caduca
    format: date
  - path: workflow_run.id
    label: Ejecución
args:
  owner: jaminsmoke
  repo: Freemings
  artifact_id: "15736910630"
```
