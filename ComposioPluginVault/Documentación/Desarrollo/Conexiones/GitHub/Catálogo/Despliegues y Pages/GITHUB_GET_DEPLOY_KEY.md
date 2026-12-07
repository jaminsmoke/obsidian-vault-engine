---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEPLOY_KEY"
nombre: "Ver una clave de despliegue"
familia: "Despliegues y Pages"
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
  - "Ver una clave de despliegue"
---

# Ver una clave de despliegue

Tool `GITHUB_GET_DEPLOY_KEY` · lectura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DEPLOY_KEY`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura; el recurso tiene que existir en el entorno indicado
- **Limitaciones**: El `key_id` es numérico y propio del repositorio; con uno de otro repositorio responde 404. La clave pública se devuelve completa, nunca la privada.

Devuelve una deploy key del repositorio por su id.

> [!note] Respuesta verificada
> Con la deploy key `172372431` devuelve `{ "id": 172372431, "title": "clave-de-prueba", "read_only": true, "enabled": true, "key": "ssh-ed25519 AAAA…" }`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_DEPLOY_KEY
label: Ver una clave de despliegue
description: Devuelve una deploy key del repositorio por su id.
submit: Ver clave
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
  - key: key_id
    label: "Id de la clave"
    required: true
    default: "172372431"
```
