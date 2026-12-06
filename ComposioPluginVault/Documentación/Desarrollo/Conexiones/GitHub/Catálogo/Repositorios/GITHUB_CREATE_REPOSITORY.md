---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_REPOSITORY"
nombre: "Create repository"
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
  - "Crear un repositorio"
---

# Crear un repositorio

Tool `GITHUB_CREATE_REPOSITORY` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_REPOSITORY`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Crea el repositorio en la cuenta del usuario autenticado, no en una organización. El nombre debe ser único para ese usuario. Las opciones avanzadas de merge (`merge_commit_title`, `squash_merge_commit_message`, etc.) se omiten del formulario para no arrastrar valores incompatibles entre sí. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_REPOSITORY
label: Crear un repositorio
submit: Ejecutar
description: Crea un repositorio nuevo en tu cuenta con el nombre y la visibilidad indicados.
result: notice
fields:
- key: name
  label: Nombre
  placeholder: repo-de-prueba
  required: true
- key: description
  label: Descripción
  placeholder: Repositorio de prueba
- key: private
  label: Privado
  type: checkbox
  default: true
- key: auto_init
  label: Inicializar con README
  type: checkbox
- key: has_issues
  label: Issues activadas
  type: checkbox
  default: true
- key: has_wiki
  label: Wiki activada
  type: checkbox
  default: true
- key: has_projects
  label: Projects activados
  type: checkbox
  default: true
- key: is_template
  label: Marcar como plantilla
  type: checkbox
- key: gitignore_template
  label: Plantilla de .gitignore
  placeholder: Node
- key: license_template
  label: Plantilla de licencia
  placeholder: mit
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Crea un repositorio real en tu cuenta: usa un nombre de prueba y revisa la visibilidad. No se ejecutó durante la documentación.
