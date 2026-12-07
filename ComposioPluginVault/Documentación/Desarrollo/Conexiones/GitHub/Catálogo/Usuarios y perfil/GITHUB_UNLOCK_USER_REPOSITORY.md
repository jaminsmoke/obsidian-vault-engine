---
tags:
  - composio
  - github-tool
slug: "GITHUB_UNLOCK_USER_REPOSITORY"
nombre: "Desbloquear un repositorio migrado"
familia: "Usuarios y perfil"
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
  - "Desbloquear un repositorio migrado"
---

# Desbloquear un repositorio migrado

Tool `GITHUB_UNLOCK_USER_REPOSITORY` · escritura · Usuarios y perfil.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_UNLOCK_USER_REPOSITORY`
- **Familia**: Usuarios y perfil
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas. Solo aplica a migraciones de usuario en curso: `migration_id` es numérico y `repo_name` debe estar bloqueado por la migración.

Desbloquea un repositorio que quedó bloqueado durante una migración.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_UNLOCK_USER_REPOSITORY
label: Desbloquear un repositorio migrado
description: Desbloquea un repositorio que quedó bloqueado durante una migración.
submit: Desbloquear
result: notice
fields:
  - key: migration_id
    label: "ID de migración"
    type: number
    required: true
  - key: repo_name
    label: "Repositorio"
    required: true
    default: "PersonalBar"
```

> [!warning] Escritura
> Permite volver a escribir en un repositorio bloqueado por la migración. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
