---
tags:
  - composio
  - github-tool
slug: "GITHUB_UPDATE_GIT_LFS_PREFERENCE"
nombre: "Cambiar la preferencia de Git LFS"
familia: "Commits y git"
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
  - "Cambiar la preferencia de Git LFS"
---

# Cambiar la preferencia de Git LFS

Tool `GITHUB_UPDATE_GIT_LFS_PREFERENCE` · escritura · Commits y git.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UPDATE_GIT_LFS_PREFERENCE`
- **Familia**: Commits y git
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. **El endpoint está retirado** y GitHub lo desaconseja; `use_lfs` acepta `opt_in` u `opt_out`. Solo tenía sentido durante una importación.

Fijaba si una importación usaba Git LFS para los archivos grandes.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UPDATE_GIT_LFS_PREFERENCE
label: Cambiar la preferencia de Git LFS
description: Fijaba si una importación usaba Git LFS para los archivos grandes.
submit: Guardar preferencia
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "PersonalBar"
  - key: use_lfs
    label: "Uso de LFS"
    type: select
    options:
      - opt_in
      - opt_out
    required: true
    default: "opt_out"
```

> [!warning] Escritura
> El endpoint está retirado: la llamada falla o no tiene efecto. Se documenta el contrato para no dejarlo sin ficha. No se ejecutó durante la documentación.
