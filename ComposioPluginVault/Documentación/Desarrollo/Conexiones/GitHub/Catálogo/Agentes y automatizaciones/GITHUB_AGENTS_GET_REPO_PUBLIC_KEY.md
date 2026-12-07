---
tags:
  - composio
  - github-tool
slug: "GITHUB_AGENTS_GET_REPO_PUBLIC_KEY"
nombre: "Clave pública de secretos de agente del repositorio"
familia: "Agentes y automatizaciones"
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
  - "Clave pública de secretos de agente del repositorio"
---

# Clave pública de secretos de agente del repositorio

Tool `GITHUB_AGENTS_GET_REPO_PUBLIC_KEY` · lectura · Agentes y automatizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_AGENTS_GET_REPO_PUBLIC_KEY`
- **Familia**: Agentes y automatizaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la clave
- **Limitaciones**: La clave es la que usa la API para cifrar el valor antes de enviarlo; cambia cuando rota la del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_AGENTS_GET_REPO_PUBLIC_KEY
label: Clave pública de secretos de agente del repositorio
refresh: manual
props:
  - path: key_id
    label: "Id de la clave"
  - path: key
    label: "Clave pública"
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
