---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_REPOSITORY_SECURITY_ADVISORY"
nombre: "Ver un aviso de seguridad del repositorio"
familia: "Seguridad"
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
  - "Ver un aviso de seguridad del repositorio"
---

# Ver un aviso de seguridad del repositorio

Tool `GITHUB_GET_REPOSITORY_SECURITY_ADVISORY` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_REPOSITORY_SECURITY_ADVISORY`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: El aviso tiene que existir en ese repositorio; un GHSA de otro repositorio da 404.

Devuelve el aviso de seguridad de repositorio indicado por su GHSA.

> [!note] Respuesta verificada
> Con `jaminsmoke/composio-public` y `GHSA-gvqc-mv2v-9hrv` devuelve autor, severidad y vulnerabilidades del aviso.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GET_REPOSITORY_SECURITY_ADVISORY
label: Ver un aviso de seguridad del repositorio
description: Devuelve el aviso de seguridad de repositorio indicado por su GHSA.
submit: Ver aviso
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
  - key: ghsa_id
    label: "ID GHSA"
    required: true
    default: "GHSA-gvqc-mv2v-9hrv"

```
