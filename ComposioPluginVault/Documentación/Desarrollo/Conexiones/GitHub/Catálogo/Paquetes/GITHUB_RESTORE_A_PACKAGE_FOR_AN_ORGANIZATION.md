---
tags:
  - composio
  - github-tool
slug: "GITHUB_RESTORE_A_PACKAGE_FOR_AN_ORGANIZATION"
nombre: "Restaurar un paquete de una organización"
familia: "Paquetes"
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
  - "Restaurar un paquete de una organización"
---

# Restaurar un paquete de una organización

Tool `GITHUB_RESTORE_A_PACKAGE_FOR_AN_ORGANIZATION` · escritura · Paquetes.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_RESTORE_A_PACKAGE_FOR_AN_ORGANIZATION`
- **Familia**: Paquetes
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas y falta `read:packages`. Solo funciona si el paquete se borró hace menos de 30 días. Acepta `token`, que no se pone en el formulario.

Restaura un paquete de la organización borrado en los últimos 30 días.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_RESTORE_A_PACKAGE_FOR_AN_ORGANIZATION
label: Restaurar un paquete de una organización
description: Restaura un paquete de la organización borrado en los últimos 30 días.
submit: Restaurar paquete
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: package_type
    label: "Tipo de paquete"
    type: select
    options:
      - npm
      - maven
      - rubygems
      - docker
      - nuget
      - container
    required: true
    default: "npm"
  - key: package_name
    label: "Paquete"
    required: true
```

> [!warning] Escritura
> Reaparece un paquete de la organización y vuelve a ser consumible por sus repositorios. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
