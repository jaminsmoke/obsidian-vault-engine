---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEPENDENCY_DIFF"
nombre: "Diferencias de dependencias entre dos commits"
familia: "Dependencias y SBOM"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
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
  - "Diferencias de dependencias entre dos commits"
---

# Diferencias de dependencias entre dos commits

Tool `GITHUB_GET_DEPENDENCY_DIFF` · lectura · Dependencias y SBOM.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DEPENDENCY_DIFF`
- **Familia**: Dependencias y SBOM
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer cambio y su manifiesto
- **Limitaciones**: `basehead` va como `base...head`. De `72b4182` a `aeed19e` en `PersonalBar` devuelve 185 cambios, todos `added`: 180 de Maven en `settings.gradle.kts`, 4 de GitHub Actions en `.github/workflows/release.yml` y 1 de pip en `requirements-docs.txt`, sin vulnerabilidades asociadas. Comparar un commit consigo mismo devuelve `dependency_changes: []`.

> [!note] Respuesta verificada
> basehead va como base...head.

Compara el grafo de dependencias entre dos referencias de un repositorio.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_DEPENDENCY_DIFF
label: Cambios de dependencias entre dos commits
refresh: manual
props:
  - path: dependency_changes[0].change_type
    label: Cambio
  - path: dependency_changes[0].ecosystem
    label: Ecosistema
  - path: dependency_changes[0].name
    label: Paquete
  - path: dependency_changes[0].manifest
    label: Manifiesto
args:
  owner: jaminsmoke
  repo: PersonalBar
  basehead: 72b41822008e4268c6d2f79254556fc4ba02c81e...aeed19e379a1369569a52e74471f00bbef605950
```

