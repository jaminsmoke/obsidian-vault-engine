---
tags:
  - composio
  - github-tool
slug: "GITHUB_SECRET_SCANNING_UPDATE_ORG_PATTERN_CONFIGS"
nombre: "Configurar patrones de la organización"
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
  - "Configurar patrones de la organización"
---
# Configurar patrones de la organización

Tool `GITHUB_SECRET_SCANNING_UPDATE_ORG_PATTERN_CONFIGS` · escritura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SECRET_SCANNING_UPDATE_ORG_PATTERN_CONFIGS`
- **Familia**: Seguridad
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó durante la documentación. Requiere administración y GHAS; `custom_pattern_settings` y `provider_pattern_settings` son listas y van en `args`.

Actualiza la configuración de patrones de secret scanning de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_SECRET_SCANNING_UPDATE_ORG_PATTERN_CONFIGS
label: "Configurar patrones de la organización"
description: "Actualiza la configuración de patrones de secret scanning de la organización."
submit: Ejecutar
result: notice
fields:
  - key: pattern_config_version
    label: "Versión de configuración"
    default: 1.0.0
args:
  org: "SiberIA-Solutions"
  custom_pattern_settings: []
  provider_pattern_settings: []
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. No se ejecutó durante la documentación.
