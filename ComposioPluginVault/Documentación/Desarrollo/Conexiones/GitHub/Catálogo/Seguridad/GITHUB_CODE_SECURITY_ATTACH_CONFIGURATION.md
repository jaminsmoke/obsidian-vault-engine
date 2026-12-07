---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SECURITY_ATTACH_CONFIGURATION"
nombre: "Aplicar configuración de seguridad"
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
  - "Aplicar configuración de seguridad"
---
# Aplicar configuración de seguridad

Tool `GITHUB_CODE_SECURITY_ATTACH_CONFIGURATION` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SECURITY_ATTACH_CONFIGURATION`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere GitHub Advanced Security y administración de la organización, que devolvieron 403 en las pruebas de lectura.

Aplica una configuración de seguridad de código a un conjunto de repositorios de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SECURITY_ATTACH_CONFIGURATION
label: "Aplicar configuración de seguridad"
description: "Aplica una configuración de seguridad de código a un conjunto de repositorios de la organización."
submit: Ejecutar
result: notice
fields:
  - key: configuration_id
    label: "Id de la configuración"
    type: number
    required: true
    placeholder: "123456"
  - key: scope
    label: "Alcance"
    type: select
    required: true
    default: selected
    options:
      - "all"
      - "all_without_configurations"
      - "public"
      - "private_or_internal"
      - "selected"
args:
  org: "SiberIA-Solutions"
  selected_repository_ids:
    - 101
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Cambia la configuración de seguridad de los repositorios seleccionados.
