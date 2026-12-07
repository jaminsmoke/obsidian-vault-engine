---
tags:
  - composio
  - github-tool
slug: "GITHUB_DISABLE_PRIVATE_VULN_REPORTING_FOR_REPO"
nombre: "Desactivar reporte privado de vulnerabilidades"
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
  - "Desactivar reporte privado de vulnerabilidades"
---
# Desactivar reporte privado de vulnerabilidades

Tool `GITHUB_DISABLE_PRIVATE_VULN_REPORTING_FOR_REPO` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DISABLE_PRIVATE_VULN_REPORTING_FOR_REPO`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Al desactivarlo, los investigadores ya no pueden enviar avisos privados desde GitHub.

Apaga el reporte privado de vulnerabilidades del repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DISABLE_PRIVATE_VULN_REPORTING_FOR_REPO
label: "Desactivar reporte privado de vulnerabilidades"
description: "Apaga el reporte privado de vulnerabilidades del repositorio."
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
    default: hibernation-harness
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Cierra el canal privado de reporte de vulnerabilidades del repositorio.
