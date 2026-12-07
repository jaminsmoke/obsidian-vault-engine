---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SECURITY_UPDATE_CONFIGURATION"
nombre: "Actualizar configuración de seguridad"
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
  - "Actualizar configuración de seguridad"
---
# Actualizar configuración de seguridad

Tool `GITHUB_CODE_SECURITY_UPDATE_CONFIGURATION` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SECURITY_UPDATE_CONFIGURATION`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere administración y GHAS; el id de la configuración se obtiene de la lectura, que respondió 403.

Cambia nombre, aplicación o controles de una configuración de seguridad existente.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SECURITY_UPDATE_CONFIGURATION
label: "Actualizar configuración de seguridad"
description: "Cambia nombre, aplicación o controles de una configuración de seguridad existente."
submit: Ejecutar
result: notice
fields:
  - key: configuration_id
    label: "Id de la configuración"
    type: number
    required: true
    placeholder: "123456"
  - key: name
    label: "Nombre"
    placeholder: "Baseline"
  - key: description
    label: "Descripción"
  - key: enforcement
    label: "Aplicación"
    type: select
    options:
      - "enforced"
      - "unenforced"
  - key: code_security
    label: "Seguridad de código"
    type: select
    options:
      - "enabled"
      - "disabled"
      - "not_set"
  - key: secret_scanning
    label: "Secret scanning"
    type: select
    options:
      - "enabled"
      - "disabled"
      - "not_set"
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
