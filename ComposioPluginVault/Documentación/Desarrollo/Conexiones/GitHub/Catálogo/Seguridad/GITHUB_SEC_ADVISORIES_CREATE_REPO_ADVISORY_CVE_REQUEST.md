---
tags:
  - composio
  - github-tool
slug: "GITHUB_SEC_ADVISORIES_CREATE_REPO_ADVISORY_CVE_REQUEST"
nombre: "Pedir CVE para un aviso"
familia: "Seguridad"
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
  - "Pedir CVE para un aviso"
---
# Pedir CVE para un aviso

Tool `GITHUB_SEC_ADVISORIES_CREATE_REPO_ADVISORY_CVE_REQUEST` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SEC_ADVISORIES_CREATE_REPO_ADVISORY_CVE_REQUEST`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Necesita un `ghsa_id` real; sin avisos de repositorio no hay nada que enviar a CVE.

Solicita un identificador CVE para un aviso de seguridad del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SEC_ADVISORIES_CREATE_REPO_ADVISORY_CVE_REQUEST
label: "Pedir CVE para un aviso"
description: "Solicita un identificador CVE para un aviso de seguridad del repositorio."
submit: Ejecutar
result: notice
fields:
  - key: ghsa_id
    label: "GHSA"
    required: true
    placeholder: "GHSA-xxxx-xxxx-xxxx"
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
