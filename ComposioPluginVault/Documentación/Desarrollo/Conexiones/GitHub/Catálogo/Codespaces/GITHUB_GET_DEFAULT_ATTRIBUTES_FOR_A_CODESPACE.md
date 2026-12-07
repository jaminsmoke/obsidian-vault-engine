---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_DEFAULT_ATTRIBUTES_FOR_A_CODESPACE"
nombre: "Atributos por defecto de un codespace"
familia: "Codespaces"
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
  - "Atributos por defecto de un codespace"
---

# Atributos por defecto de un codespace

Tool `GITHUB_GET_DEFAULT_ATTRIBUTES_FOR_A_CODESPACE` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_DEFAULT_ATTRIBUTES_FOR_A_CODESPACE`
- **Familia**: Codespaces
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con la región y el dev container por defecto
- **Limitaciones**: Devuelve `defaults` con la región y el dev container de la referencia pedida; `devcontainer_path` vuelve `null` cuando el repositorio no declara uno. `ref` es opcional y sin él se usa la rama por defecto. El propietario facturable es la cuenta (id 80690017).

> [!note] Respuesta verificada
> Devuelve defaults con la región y el dev container de la referencia pedida; devcontainer_path vuelve null cuando el repositorio no declara uno.

Consulta la región, la máquina y el dev container que GitHub usaría al crear un codespace en una referencia.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_DEFAULT_ATTRIBUTES_FOR_A_CODESPACE
label: Atributos por defecto de un codespace
refresh: manual
props:
  - path: defaults.location
    label: Región
  - path: defaults.devcontainer_path
    label: Dev container
  - path: billable_owner.login
    label: Propietario facturable
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  ref: main
```
