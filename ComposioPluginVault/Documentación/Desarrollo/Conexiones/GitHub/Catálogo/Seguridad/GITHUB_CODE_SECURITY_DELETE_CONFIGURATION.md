---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SECURITY_DELETE_CONFIGURATION"
nombre: "Borrar configuración de seguridad"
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
  - "Borrar configuración de seguridad"
---
# Borrar configuración de seguridad

Tool `GITHUB_CODE_SECURITY_DELETE_CONFIGURATION` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SECURITY_DELETE_CONFIGURATION`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere administración y GHAS; los repositorios con esa configuración dejan de aplicarla.

Elimina una configuración de seguridad de código de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CODE_SECURITY_DELETE_CONFIGURATION
label: "Borrar configuración de seguridad"
description: "Elimina una configuración de seguridad de código de la organización."
submit: Ejecutar
result: notice
fields:
  - key: configuration_id
    label: "Id de la configuración"
    type: number
    required: true
    placeholder: "123456"
args:
  org: "SiberIA-Solutions"
```

> [!danger] Escritura destructiva
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
> Borra la configuración y los repositorios que la usaban vuelven a la configuración por defecto.
