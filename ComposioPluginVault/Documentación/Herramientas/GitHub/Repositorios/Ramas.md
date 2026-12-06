---
tags:
  - composio
  - herramientas
  - github
---

# Ramas

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_BRANCHES`
- **Familia**: Repositorios
- **Bloques compatibles**: `table`, `list`, `button`, `actions`
- **Recomendado**: `table` con SHA corto
- **Limitaciones**: Necesita `owner`/`repo` en `args`, así que no inline. `protected` es booleano y la tabla lo muestra como `true`/`false`.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Bloques/`; aquí solo cambia la tool y sus argumentos.


```composio
type: table
tool: GITHUB_LIST_BRANCHES
path: branches
label: Ramas
limit: 20
empty: Sin ramas.
refresh: manual
columns:
  - label: Rama
    path: name
  - label: SHA
    path: commit.sha
    format: short
  - label: Protegida
    path: protected
args:
  owner: jaminsmoke
  repo: Freemings
  per_page: 20
```

`protected` sale como `true` / `false`; la tabla no traduce booleanos, así que se lee tal cual.
