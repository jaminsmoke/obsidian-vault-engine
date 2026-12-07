---
tags:
  - composio
  - github-tool
slug: "GITHUB_ABORT_REPOSITORY_MIGRATION"
nombre: "Abortar una migración de repositorio"
familia: "Migraciones"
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
  - "Abortar una migración de repositorio"
---

# Abortar una migración de repositorio

Tool `GITHUB_ABORT_REPOSITORY_MIGRATION` · escritura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_ABORT_REPOSITORY_MIGRATION`
- **Familia**: Migraciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba y la llamada fallaría igual que las lecturas por falta de `admin:org`. Usa GraphQL y exige el node ID global de la migración, no el número que aparece en la lista. Cancelar deja la migración inservible: hay que volver a lanzarla.

Cancela una migración de repositorio que está en cola o en curso.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_ABORT_REPOSITORY_MIGRATION
label: Abortar una migración de repositorio
description: Cancela una migración de repositorio que está en cola o en curso.
submit: Abortar migración
result: notice
fields:
  - key: migrationId
    label: "ID de migración (node ID)"
    required: true
  - key: clientMutationId
    label: "ID de mutación"
```

> [!warning] Escritura
> Cancela una migración en curso y obliga a relanzarla. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
