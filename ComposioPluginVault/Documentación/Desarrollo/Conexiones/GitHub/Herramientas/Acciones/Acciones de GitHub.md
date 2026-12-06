# Acciones de GitHub

Parte de [[GitHub]].

## Ficha

- **Tools**: `Varias tools de lectura de GitHub`
- **Familia**: Acciones
- **Bloques compatibles**: `actions`, `button`
- **Recomendado**: `actions` para agrupar botones de lectura en una fila
- **Limitaciones**: Cada botón hereda las reglas de su tool: lectura en `value`/`list`, escritura solo con permiso y confirmación. Un botón de escritura desactivado no bloquea los demás.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.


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
