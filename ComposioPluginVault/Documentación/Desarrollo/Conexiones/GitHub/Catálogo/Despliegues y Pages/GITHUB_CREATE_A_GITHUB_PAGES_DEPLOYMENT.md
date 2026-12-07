---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_GITHUB_PAGES_DEPLOYMENT"
nombre: "Crear un despliegue de Pages"
familia: "Despliegues y Pages"
tipo: "escritura"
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
  - "Crear un despliegue de Pages"
---

# Crear un despliegue de Pages

Tool `GITHUB_CREATE_A_GITHUB_PAGES_DEPLOYMENT` · escritura · Despliegues y Pages.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_GITHUB_PAGES_DEPLOYMENT`
- **Familia**: Despliegues y Pages
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. El token OIDC solo lo emite un workflow de Actions, no se puede usar desde el vault.

Publica un artefacto en Pages con un token OIDC del workflow.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CREATE_A_GITHUB_PAGES_DEPLOYMENT
label: Crear un despliegue de Pages
description: Publica un artefacto en Pages con un token OIDC del workflow.
submit: Ejecutar
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: jaminsmoke
  - key: repo
    label: "Repositorio"
    required: true
    default: PersonalBar
  - key: oidc_token
    label: "Token OIDC"
    required: true
    placeholder: "Token del paso de Actions"
  - key: artifact_url
    label: "URL del artefacto"
  - key: environment
    label: "Entorno"
    default: github-pages
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
