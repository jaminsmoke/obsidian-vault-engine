---
tags:
  - composio
  - notion-tool
slug: "NOTION_GET_ABOUT_USER"
toolkit: "notion"
nombre: "Get about user"
familia: "Usuarios"
tipo: "lectura"
bloque_recomendado:
  - form
bloque_compatible:
  - value
  - actions
  - button
bloque_incompatible:
  - chart
  - timeline
estado: "completado"
verificado: true
aliases:
  - "Get about user"
---

# Get about user

Tool `NOTION_GET_ABOUT_USER` · lectura · Usuarios.

Parte de [[Notion]].

## Ficha

- **Bloques compatibles**: `value`, `actions`, `button`
- **Recomendado**: `form` con los argumentos del esquema
- **Permisos**: lectura, sin necesidad de activar las acciones de escritura
- **Limitaciones**: Verificada contra el workspace «Proyectos de Programacion» el 7 de diciembre de 2026.

> [!note] Respuesta verificada
> "avatar_url":null,"id":"RECURSO_EJEMPLO_50","name":"JaminSmoke","object":"user","person":{"email":"usuario-02@example.com","email_veri

## Formulario

```composio
type: form
tool: NOTION_GET_ABOUT_USER
label: "Get about user"
description: "Retrieves detailed information about a specific Notion user, such as their name, avatar, and email, based on their unique user ID."
submit: Ejecutar
result: notice
fields:
  - key: user_id
    label: "User Id"
    required: true
    placeholder: "d40e73cb-a769-4109-b8ad-14f9f4db1219"
```
