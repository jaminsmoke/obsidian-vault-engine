---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GLOBAL_SECURITY_ADVISORY"
nombre: "Get a global security advisory"
familia: "Seguridad"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - value
  - fields
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Aviso global"
---

# Aviso de seguridad global

Tool `GITHUB_GET_GLOBAL_SECURITY_ADVISORY` · lectura · Seguridad.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GLOBAL_SECURITY_ADVISORY`
- **Familia**: Seguridad
- **Bloques compatibles**: `value`, `fields`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos principales
- **Limitaciones**: Acepta el `ghsa_id` global (`GHSA-jfh8-c2jp-5v3q`), no avisos de repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

Aviso de Log4Shell, el más conocido del catálogo:

```composio
type: fields
tool: GITHUB_GET_GLOBAL_SECURITY_ADVISORY
label: Aviso de seguridad
refresh: manual
props:
  - path: ghsa_id
    label: GHSA
  - path: cve_id
    label: CVE
  - path: severity
    label: Gravedad
  - path: summary
    label: Resumen
    format: line
  - path: cvss.score
    label: CVSS
    format: number
    decimals: 1
  - path: published_at
    label: Publicado
    format: date
  - path: html_url
    label: Enlace
    format: link
args:
  ghsa_id: GHSA-jfh8-c2jp-5v3q
```

## Ejemplo compatible

Formulario alternativo para la misma tool.

```composio
type: form
tool: GITHUB_GET_GLOBAL_SECURITY_ADVISORY
label: Formulario compatible
description: Mismos argumentos que el ejemplo, con campos editables.
submit: Ejecutar
fields:
- key: ghsa_id
  label: ID de GHSA
  default: "GHSA-jfh8-c2jp-5v3q"
  required: true
args:
  ghsa_id: GHSA-jfh8-c2jp-5v3q
```
