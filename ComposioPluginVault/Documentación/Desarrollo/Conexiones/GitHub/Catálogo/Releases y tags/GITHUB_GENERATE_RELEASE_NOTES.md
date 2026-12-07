---
tags:
  - composio
  - github-tool
slug: "GITHUB_GENERATE_RELEASE_NOTES"
nombre: "Generar notas de release"
familia: "Releases y tags"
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
  - "Generar notas de release"
---

# Generar notas de release

Tool `GITHUB_GENERATE_RELEASE_NOTES` · escritura · Releases y tags.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GENERATE_RELEASE_NOTES`
- **Familia**: Releases y tags
- **Bloques compatibles**: `form`, `actions`, `button`, `value`
- **Recomendado**: `form` con los argumentos obligatorios
- **Confirmación**: el formulario pide confirmación con los argumentos antes de llamar a la tool, y requiere **Permitir acciones de escritura** en Ajustes
- **Limitaciones**: No se ejecutó: las escrituras están desactivadas, aunque **no modifica el repositorio**: solo devuelve Markdown. Si omites `previous_tag_name`, GitHub compara contra el tag anterior; `configuration_file_path` apunta a un `.github/release.yml`.

Genera el Markdown de notas de release con cambios, pull requests y colaboradores.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: form
tool: GITHUB_GENERATE_RELEASE_NOTES
label: Generar notas de release
description: Genera el Markdown de notas de release con cambios, pull requests y colaboradores.
submit: Generar notas
result: notice
fields:
  - key: owner
    label: "Propietario"
    required: true
    default: "jaminsmoke"
  - key: repo
    label: "Repositorio"
    required: true
    default: "obsidian-composio-tools"
  - key: tag_name
    label: "Tag"
    required: true
    default: "0.4.44"
  - key: previous_tag_name
    label: "Tag anterior"
    default: "0.4.43"
```

> [!warning] Escritura
> No cambia nada en GitHub: devuelve las notas para copiarlas. Se documenta con aviso porque la tool está marcada de escritura. No se ejecutó durante la documentación.
