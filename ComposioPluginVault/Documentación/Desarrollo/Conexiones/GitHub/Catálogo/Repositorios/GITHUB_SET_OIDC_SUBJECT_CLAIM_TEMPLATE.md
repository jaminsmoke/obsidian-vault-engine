---
tags:
  - composio
  - github-tool
slug: "GITHUB_SET_OIDC_SUBJECT_CLAIM_TEMPLATE"
nombre: "Set custom OIDC subject claim template"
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
  - "Configurar la plantilla de subject OIDC"
---

# Configurar la plantilla de subject OIDC

Tool `GITHUB_SET_OIDC_SUBJECT_CLAIM_TEMPLATE` · escritura · Repositorios.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_SET_OIDC_SUBJECT_CLAIM_TEMPLATE`
- **Familia**: Repositorios
- **Bloques compatibles**: `form`, `button`, `actions`
- **Recomendado**: `form` con `use_default` y confirmación
- **Limitaciones**: Con `use_default` activo se aplica la plantilla de GitHub y se ignora el resto. Si lo desactivas necesitas `include_claim_keys`, que es una lista y se omite del formulario: envíala por API o con un bloque `value`. Cambiar la plantilla invalida las confianzas OIDC que dependan del subject anterior. No se ejecutó durante la documentación.

```composio
type: form
tool: GITHUB_SET_OIDC_SUBJECT_CLAIM_TEMPLATE
label: Plantilla de subject OIDC
submit: Ejecutar
description: Aplica la plantilla por defecto o la basada en el ID inmutable del repositorio.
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
- key: use_default
  label: Usar la plantilla por defecto
  type: checkbox
  default: true
  required: true
- key: use_immutable_subject
  label: Usar subject inmutable basado en el ID
  type: checkbox
```

> [!warning] Escritura
> Requiere **Permitir acciones de escritura**, permisos de administración y confirmación antes de llamar a la tool. Cambiar el subject OIDC puede romper despliegues en la nube que confíen en el anterior. No se ejecutó durante la documentación.
