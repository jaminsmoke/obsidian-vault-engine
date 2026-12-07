---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SECURITY_CREATE_CONFIGURATION"
nombre: "Crear configuración de seguridad"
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
  - "Crear configuración de seguridad"
---
# Crear configuración de seguridad

Tool `GITHUB_CODE_SECURITY_CREATE_CONFIGURATION` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SECURITY_CREATE_CONFIGURATION`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere GitHub Advanced Security en la organización; el endpoint respondió 403 en las lecturas.

Crea una configuración de seguridad de código para la organización con los controles que elijas.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SECURITY_CREATE_CONFIGURATION
label: "Crear configuración de seguridad"
description: "Crea una configuración de seguridad de código para la organización con los controles que elijas."
submit: Ejecutar
result: notice
fields:
  - key: name
    label: "Nombre"
    required: true
    default: Baseline
  - key: description
    label: "Descripción"
    placeholder: "Configuración por defecto"
  - key: enforcement
    label: "Aplicación"
    type: select
    default: enforced
    options:
      - "enforced"
      - "unenforced"
  - key: code_security
    label: "Seguridad de código"
    type: select
    default: enabled
    options:
      - "enabled"
      - "disabled"
      - "not_set"
  - key: secret_scanning
    label: "Secret scanning"
    type: select
    default: enabled
    options:
      - "enabled"
      - "disabled"
      - "not_set"
  - key: dependabot_alerts
    label: "Alertas de Dependabot"
    type: select
    default: enabled
    options:
      - "enabled"
      - "disabled"
      - "not_set"
  - key: advanced_security
    label: "Advanced Security"
    type: select
    default: enabled
    options:
      - "enabled"
      - "disabled"
      - "code_security"
      - "secret_protection"
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
