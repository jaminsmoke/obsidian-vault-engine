---
tags:
  - composio
  - github-tool
slug: "GITHUB_CODE_SECURITY_GET_CONFIGURATION_FOR_REPOSITORY"
nombre: "Get the code security configuration associated with a repository"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - value
bloque_compatible:
  - value
  - fields
  - button
  - actions
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Configuración de seguridad"
---

# Configuración de seguridad de código del repositorio

Tool `GITHUB_CODE_SECURITY_GET_CONFIGURATION_FOR_REPOSITORY` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CODE_SECURITY_GET_CONFIGURATION_FOR_REPOSITORY`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`
- **Recomendado**: `value` con el dato suelto
- **Limitaciones**: El conector devuelve un mensaje de éxito (`details`) en lugar del objeto de configuración: el repositorio no tiene una configuración de seguridad de código asociada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Respuesta del repositorio de ejemplo:

```composio
type: value
tool: GITHUB_CODE_SECURITY_GET_CONFIGURATION_FOR_REPOSITORY
path: details
label: Configuración de seguridad
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_CODE_SECURITY_GET_CONFIGURATION_FOR_REPOSITORY
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: owner
  label: Propietario
  default: "jaminsmoke"
  required: true
- key: repo
  label: Repositorio
  default: "obsidian-composio-tools"
  required: true
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
