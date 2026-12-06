---
tags:
  - composio
  - github-tool
slug: "GITHUB_DEPENDABOT_REPOSITORY_ACCESS_FOR_ORG"
nombre: "Lists the repositories Dependabot can access in an organization"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Acceso de Dependabot"
---

# Acceso de Dependabot a repositorios

Tool `GITHUB_DEPENDABOT_REPOSITORY_ACCESS_FOR_ORG` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DEPENDABOT_REPOSITORY_ACCESS_FOR_ORG`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: `accessible_repositories` está vacío y `default_level: public`: la organización no restringe el acceso de Dependabot.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Nivel de acceso por defecto de Dependabot en `SiberIA-Solutions`:

```composio
type: fields
tool: GITHUB_DEPENDABOT_REPOSITORY_ACCESS_FOR_ORG
label: Acceso de Dependabot
refresh: manual
props:
  - path: default_level
    label: Nivel por defecto
args:
  org: SiberIA-Solutions
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_DEPENDABOT_REPOSITORY_ACCESS_FOR_ORG
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: org
  label: Organización
  default: "SiberIA-Solutions"
  required: true
args:
  org: SiberIA-Solutions
```
