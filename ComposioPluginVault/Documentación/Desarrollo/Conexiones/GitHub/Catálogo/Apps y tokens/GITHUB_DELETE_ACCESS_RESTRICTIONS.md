---
tags:
  - composio
  - github-tool
slug: "GITHUB_DELETE_ACCESS_RESTRICTIONS"
nombre: "Quitar las restricciones de empuje"
familia: "Apps y tokens"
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
  - "Quitar las restricciones de empuje"
---

# Quitar las restricciones de empuje

Tool `GITHUB_DELETE_ACCESS_RESTRICTIONS` · escritura · Apps y tokens.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_DELETE_ACCESS_RESTRICTIONS`
- **Familia**: Apps y tokens
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el bloque pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Borra **todas** las restricciones de la rama (usuarios, equipos y Apps) y deja la protección sin lista de excepciones.

Elimina todas las restricciones de acceso de una rama protegida.

> [!info] Autenticación
> Token de usuario con administración del repositorio, o installation token con ese permiso.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_DELETE_ACCESS_RESTRICTIONS
label: Quitar las restricciones de empuje
description: Elimina todas las restricciones de acceso de una rama protegida.
submit: Quitar restricciones
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: branch
    label: "Rama"
    required: true
    default: "main"
```

> [!danger] Escritura destructiva
> Desaparecen las excepciones de empuje de usuarios, equipos y Apps: solo podrán empujar quienes permita la regla general. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
