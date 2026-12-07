---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_SECURITY_VULNERABILITIES"
nombre: "List security vulnerabilities"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - table
bloque_compatible:
  - value
  - list
  - table
  - button
  - actions
  - form
bloque_incompatible:
  - fields
  - chart
  - timeline
estado: "completado"
aliases:
  - "Vulnerabilidades"
---

# Vulnerabilidades de dependencias

Tool `GITHUB_LIST_SECURITY_VULNERABILITIES` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_SECURITY_VULNERABILITIES`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `list`, `table`, `button`, `actions`, `form`
- **Recomendado**: `table` con las columnas clave
- **Limitaciones**: Devuelve `total_count` y paginación GraphQL: el catálogo tiene 71.715 vulnerabilidades.

> [!note] Respuesta verificada
> Devuelve total_count y paginación GraphQL: el catálogo tiene 71.715 vulnerabilidades.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Cinco vulnerabilidades del catálogo global:

```composio
type: table
tool: GITHUB_LIST_SECURITY_VULNERABILITIES
path: vulnerabilities
label: Vulnerabilidades
limit: 5
empty: Sin vulnerabilidades.
refresh: manual
columns:
  - label: Paquete
    path: package.name
  - label: Gravedad
    path: severity
  - label: Rango afectado
    path: vulnerableVersionRange
  - label: Primera versión corregida
    path: firstPatchedVersion.identifier
args:
  first: 5
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_LIST_SECURITY_VULNERABILITIES
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: first
  label: Resultados
  default: 5
  required: true
  type: number
args:
  first: 5
```
