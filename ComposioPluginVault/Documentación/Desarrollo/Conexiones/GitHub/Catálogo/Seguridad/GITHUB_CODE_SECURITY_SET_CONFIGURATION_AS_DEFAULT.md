---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SECURITY_SET_CONFIGURATION_AS_DEFAULT"
nombre: "Configuración por defecto"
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
  - "Configuración por defecto"
---
# Configuración por defecto

Tool `GITHUB_CODE_SECURITY_SET_CONFIGURATION_AS_DEFAULT` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SECURITY_SET_CONFIGURATION_AS_DEFAULT`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere administración de la organización y GHAS.

Marca una configuración de seguridad como la predeterminada para los repositorios nuevos.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SECURITY_SET_CONFIGURATION_AS_DEFAULT
label: "Configuración por defecto"
description: "Marca una configuración de seguridad como la predeterminada para los repositorios nuevos."
submit: Ejecutar
result: notice
fields:
  - key: configuration_id
    label: "Id de la configuración"
    type: number
    required: true
    placeholder: "123456"
  - key: default_for_new_repos
    label: "Para repos nuevos"
    type: select
    required: true
    default: all
    options:
      - "all"
      - "none"
      - "private_and_internal"
      - "public"
args:
  org: "SiberIA-Solutions"
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
