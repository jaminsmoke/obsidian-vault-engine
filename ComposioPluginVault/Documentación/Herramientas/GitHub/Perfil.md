# Perfil

Parte de [[GitHub]].

Valor dinámico desde GitHub:

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: login
label: GitHub
format: badge
map:
  jaminsmoke: green
refresh: manual
```

Nombre:

```composio
type: value
tool: GITHUB_GET_THE_AUTHENTICATED_USER
path: name
label: Nombre
refresh: manual
```

Botón de solo lectura:

```composio
type: button
tool: GITHUB_GET_THE_AUTHENTICATED_USER
label: Actualizar perfil
result: inline
```

Acciones:

```composio
type: actions
label: Acciones de GitHub
buttons:
  - label: Actualizar perfil
    tool: GITHUB_GET_THE_AUTHENTICATED_USER
    result: inline
  - label: Listar repos
    tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
    result: inline
```
