---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_FORK"
nombre: "Create a fork"
familia: "Repositorios"
tipo: "escritura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Crear un fork"
---

# Crear un fork

Tool `GITHUB_CREATE_A_FORK` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_FORK`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Necesitas acceso al repositorio original y permiso de creación en la organización de destino, si indicas una. El fork se crea en tu cuenta si dejas `organization` vacío. GitHub no permite forkear un fork en algunos casos. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_A_FORK
label: Crear un fork
submit: Ejecutar
description: Crea un fork de un repositorio accesible, opcionalmente en una organización.
result: notice
fields:
- key: owner
  label: Propietario original
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio original
  default: obsidian-composio-tools
  required: true
- key: name
  label: Nombre del fork
- key: organization
  label: Organización de destino
- key: default_branch_only
  label: Copiar solo la rama por defecto
  type: checkbox
  default: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Crea un repositorio fork real en tu cuenta o en la organización indicada. No se ejecutó durante la documentación.
