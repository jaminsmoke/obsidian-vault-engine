---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_SNAPSHOT_OF_DEPENDENCIES_FOR_A_REPOSITORY"
nombre: "Create a snapshot of dependencies for a repository"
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
  - "Crear una instantánea de dependencias"
---

# Crear una instantánea de dependencias

Tool `GITHUB_CREATE_A_SNAPSHOT_OF_DEPENDENCIES_FOR_A_REPOSITORY` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_SNAPSHOT_OF_DEPENDENCIES_FOR_A_REPOSITORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con `sha`, `ref` y `scanned` válidos
- **Limitaciones**: Alimenta el grafo de dependencias y las alertas de seguridad. `sha` debe ser un commit de 40 caracteres, `ref` una referencia cualificada (`refs/heads/main`) y `scanned` una marca ISO 8601 (`YYYY-MM-DDTHH:MM:SSZ`). `metadata` y `manifests` son JSON y se envían como texto. Devuelve `201` sin cuerpo. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_A_SNAPSHOT_OF_DEPENDENCIES_FOR_A_REPOSITORY
label: Crear una instantánea de dependencias
submit: Ejecutar
description: Registra un snapshot de dependencias en el grafo de dependencias del repositorio.
result: notice
fields:
- key: owner
  label: Propietario
  default: jaminsmoke
  required: true
- key: repo
  label: Repositorio
  default: obsidian-composio-tools
  required: true
- key: version
  label: Versión del formato
  type: number
  default: 1
  required: true
- key: sha
  label: SHA del commit (40 caracteres)
  required: true
- key: ref
  label: Referencia
  default: refs/heads/main
  required: true
- key: scanned
  label: Momento del escaneo (ISO 8601)
  placeholder: "2026-12-06T10:00:00Z"
  required: true
- key: detector__name
  label: Nombre del detector
- key: detector__version
  label: Versión del detector
- key: detector__url
  label: URL del detector
- key: metadata
  label: Metadatos (JSON)
  type: textarea
- key: manifests
  label: Manifiestos (JSON)
  type: textarea
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Los datos enviados afectan a las alertas de seguridad del repositorio; usa un commit y una referencia reales. No se ejecutó durante la documentación.
