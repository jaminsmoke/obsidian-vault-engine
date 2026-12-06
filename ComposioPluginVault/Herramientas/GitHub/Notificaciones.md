---
tags:
  - composio
  - herramientas
  - github
---

# Notificaciones

Parte de [[GitHub]].

```composio
type: table
tool: GITHUB_LIST_NOTIFICATIONS_FOR_THE_AUTHENTICATED_USER
path: notifications
label: Notificaciones
limit: 10
empty: Sin notificaciones.
refresh: manual
columns:
  - label: Asunto
    path: subject.title
  - label: Tipo
    path: subject.type
  - label: Motivo
    path: reason
  - label: Repo
    path: repository.full_name
  - label: Actualizada
    path: updated_at
    format: date
args:
  per_page: 10
```

El enlace `subject.url` es la URL de la API, no la web; por eso la tabla no enlaza.
