---
tags:
  - composio
  - github-tool
slug: "GITHUB_CONVERT_ORG_MEMBER_TO_OUTSIDE_COLLABORATOR"
nombre: "Convertir un miembro en colaborador externo"
familia: "Colaboradores e invitaciones"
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
  - "Convertir un miembro en colaborador externo"
---

# Convertir un miembro en colaborador externo

Tool `GITHUB_CONVERT_ORG_MEMBER_TO_OUTSIDE_COLLABORATOR` · escritura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CONVERT_ORG_MEMBER_TO_OUTSIDE_COLLABORATOR`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `admin:org`. La persona pierde el acceso a todos los repositorios de la organización salvo los que se le asignen explícitamente. Con `async: true` la respuesta puede quedar en cola.

Convierte a un miembro de la organización en colaborador externo con acceso limitado.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_CONVERT_ORG_MEMBER_TO_OUTSIDE_COLLABORATOR
label: Convertir un miembro en colaborador externo
description: Convierte a un miembro de la organización en colaborador externo con acceso limitado.
submit: Convertir en externo
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: username
    label: "Usuario"
    required: true
    default: "jaminsmoke"
args:
  async: false
```

> [!danger] Escritura
> Destructiva: revoca el acceso del miembro a todos los repositorios de la organización de golpe. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
