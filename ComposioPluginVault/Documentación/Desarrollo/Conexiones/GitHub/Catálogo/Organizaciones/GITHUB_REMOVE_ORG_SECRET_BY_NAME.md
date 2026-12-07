---
tags:
  - composio
  - github-tool
slug: "GITHUB_REMOVE_ORG_SECRET_BY_NAME"
nombre: "Remove org secret by name"
familia: "Organizaciones"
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
  - "Remove org secret by name"
---

# Remove org secret by name

Tool `GITHUB_REMOVE_ORG_SECRET_BY_NAME` · escritura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_REMOVE_ORG_SECRET_BY_NAME`
- **Familia**: Organizaciones
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con los argumentos obligatorios y confirmación
- **Limitaciones**: Requiere permisos de administración de la organización. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_REMOVE_ORG_SECRET_BY_NAME
label: "Remove org secret by name"
submit: Ejecutar
description: "Formulario de escritura para Remove org secret by name. Revisa los argumentos y confirma."
result: notice
fields:
  - key: "org"
    label: "Organización"
    required: true
  - key: "secret_name"
    label: "Nombre del secreto"
    required: true
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración de la organización y confirmación antes de llamar a la tool. No se ejecutó durante la documentación. Es una operación destructiva o de retirada de acceso: revisa dos veces el objetivo. No escribas secretos reales en la nota; el formulario los envía a GitHub.
