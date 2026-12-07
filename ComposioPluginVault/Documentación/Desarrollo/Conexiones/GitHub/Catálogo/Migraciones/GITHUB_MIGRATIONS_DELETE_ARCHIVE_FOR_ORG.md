---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_DELETE_ARCHIVE_FOR_ORG"
nombre: "Borrar el archivo de una migración de organización"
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
  - "Borrar el archivo de una migración de organización"
---

# Borrar el archivo de una migración de organización

Tool `GITHUB_MIGRATIONS_DELETE_ARCHIVE_FOR_ORG` · escritura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_DELETE_ARCHIVE_FOR_ORG`
- **Familia**: Migraciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba y, como en las lecturas de organización, el token sin `admin:org` haría fallar la llamada. El archivo se pierde sin vuelta atrás y GitHub lo borra solo a los siete días.

Elimina el archivo exportado de una migración de la organización.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MIGRATIONS_DELETE_ARCHIVE_FOR_ORG
label: Borrar el archivo de una migración de organización
description: Elimina el archivo exportado de una migración de la organización.
submit: Borrar archivo
result: notice
fields:
  - key: org
    label: "Organización"
    required: true
    default: "SiberIA-Solutions"
  - key: migration_id
    label: "ID de migración"
    required: true
```

> [!danger] Escritura
> Destructiva: borra el archivo de la migración sin posibilidad de recuperarlo. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
