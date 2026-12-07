---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECURITY_ADVISORIES_CREATE_REPOSITORY_ADVISORY"
nombre: "Crear aviso de seguridad del repositorio"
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
  - "Crear aviso de seguridad del repositorio"
---
# Crear aviso de seguridad del repositorio

Tool `GITHUB_SECURITY_ADVISORIES_CREATE_REPOSITORY_ADVISORY` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECURITY_ADVISORIES_CREATE_REPOSITORY_ADVISORY`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. `vulnerabilities` y `cwe_ids` son listas y van en `args`; el aviso queda en borrador hasta publicarlo.

Publica un aviso de seguridad para el repositorio con severidad, versiones afectadas y CWE.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECURITY_ADVISORIES_CREATE_REPOSITORY_ADVISORY
label: "Crear aviso de seguridad del repositorio"
description: "Publica un aviso de seguridad para el repositorio con severidad, versiones afectadas y CWE."
submit: Ejecutar
result: notice
fields:
  - key: summary
    label: "Resumen"
    required: true
    placeholder: "XSS en el buscador"
  - key: description
    label: "Descripción"
    type: textarea
    required: true
  - key: severity
    label: "Severidad"
    type: select
    default: medium
    options:
      - "critical"
      - "high"
      - "medium"
      - "low"
  - key: cve_id
    label: "CVE"
    placeholder: "CVE-2026-0000"
  - key: start_private_fork
    label: "Crear fork privado"
    type: checkbox
    default: false
args:
  owner: "jaminsmoke"
  repo: "hibernation-harness"
  vulnerabilities:
    - {"package":{"ecosystem":"npm","name":"ejemplo"},"vulnerable_version_range":"<= 1.0.0","patched_versions":"1.0.1"}
  cwe_ids:
    - CWE-79
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
