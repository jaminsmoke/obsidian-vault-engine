---
tags:
  - composio
  - github-tool
slug: "GITHUB_LIST_REPOSITORY_COLLABORATORS"
nombre: "Colaboradores de un repositorio"
familia: "Colaboradores e invitaciones"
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
  - "Colaboradores de un repositorio"
---

# Colaboradores de un repositorio

Tool `GITHUB_LIST_REPOSITORY_COLLABORATORS` · lectura · Colaboradores e invitaciones.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_LIST_REPOSITORY_COLLABORATORS`
- **Familia**: Colaboradores e invitaciones
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el primer colaborador y su permiso
- **Limitaciones**: La lista llega bajo `details`, no bajo `collaborators`. `PersonalBar` y `obsidian-composio-tools` devuelven un único colaborador, `jaminsmoke` (id 80690017), con `role_name: admin` y los cinco permisos en `true`.

> [!note] Respuesta verificada
> La lista llega bajo details, no bajo collaborators.

Lista las personas y equipos con acceso directo a un repositorio, con su nivel de permiso y la afinidad (`direct`, `outside` o `all`).

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_LIST_REPOSITORY_COLLABORATORS
label: Colaboradores del repositorio
refresh: manual
props:
  - path: details[0].login
    label: Usuario
  - path: details[0].role_name
    label: Rol
  - path: details[0].permissions.admin
    label: Admin
  - path: details[0].html_url
    label: Perfil
args:
  owner: jaminsmoke
  repo: PersonalBar
```
