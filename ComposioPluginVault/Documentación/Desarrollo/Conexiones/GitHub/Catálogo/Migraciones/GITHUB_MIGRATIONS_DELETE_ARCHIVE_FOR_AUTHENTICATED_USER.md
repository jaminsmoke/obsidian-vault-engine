---
tags:
  - composio
  - github-tool
slug: "GITHUB_MIGRATIONS_DELETE_ARCHIVE_FOR_AUTHENTICATED_USER"
nombre: "Borrar el archivo de una migración del usuario"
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
  - "Borrar el archivo de una migración del usuario"
---

# Borrar el archivo de una migración del usuario

Tool `GITHUB_MIGRATIONS_DELETE_ARCHIVE_FOR_AUTHENTICATED_USER` · escritura · Migraciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_MIGRATIONS_DELETE_ARCHIVE_FOR_AUTHENTICATED_USER`
- **Familia**: Migraciones
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas en la cuenta de prueba. El archivo desaparece sin vuelta atrás; GitHub lo borra solo a los siete días, así que la tool solo sirve para adelantar la limpieza. Los metadatos de la migración se conservan.

Elimina el archivo exportado de una migración de la cuenta autenticada.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_MIGRATIONS_DELETE_ARCHIVE_FOR_AUTHENTICATED_USER
label: Borrar el archivo de una migración del usuario
description: Elimina el archivo exportado de una migración de la cuenta autenticada.
submit: Borrar archivo
result: notice
fields:
  - key: migration_id
    label: "ID de migración"
    required: true
```

> [!danger] Escritura
> Destructiva: el archivo descargable se pierde y no se puede regenerar sin repetir la migración. Requiere **Permitir acciones de escritura** y confirmación. No se ejecutó durante la documentación.
