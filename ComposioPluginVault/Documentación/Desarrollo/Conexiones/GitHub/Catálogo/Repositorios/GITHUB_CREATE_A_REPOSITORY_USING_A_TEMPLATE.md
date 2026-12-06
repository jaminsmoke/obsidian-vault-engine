---
tags:
  - composio
  - github-tool
slug: "GITHUB_CREATE_A_REPOSITORY_USING_A_TEMPLATE"
nombre: "Create a repository using a template"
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
  - "Crear un repositorio desde una plantilla"
---

# Crear un repositorio desde una plantilla

Tool `GITHUB_CREATE_A_REPOSITORY_USING_A_TEMPLATE` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_CREATE_A_REPOSITORY_USING_A_TEMPLATE`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: El repositorio plantilla debe estar marcado como template y ser accesible. Si creas dentro de una organización necesitas permiso de creación allí. `custom_properties` es un objeto y se omite del formulario. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_CREATE_A_REPOSITORY_USING_A_TEMPLATE
label: Crear un repositorio desde una plantilla
submit: Ejecutar
description: Genera un repositorio nuevo a partir de otro marcado como plantilla.
result: notice
fields:
- key: template_owner
  label: Propietario de la plantilla
  default: jaminsmoke
  required: true
- key: template_repo
  label: Repositorio plantilla
  required: true
- key: name
  label: Nombre del repositorio nuevo
  required: true
- key: owner
  label: Propietario del repositorio nuevo
  default: jaminsmoke
- key: description
  label: Descripción
- key: private
  label: Privado
  type: checkbox
  default: true
- key: include_all_branches
  label: Incluir todas las ramas
  type: checkbox
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura** y pide confirmación con los argumentos antes de llamar a la tool. Crea un repositorio real con el contenido de la plantilla. No se ejecutó durante la documentación.
