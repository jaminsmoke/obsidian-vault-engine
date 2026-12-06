---
tags:
  - composio
  - herramientas
  - github
---

# Escritura

Parte de [[GitHub]].

> [!warning] Permiso global
> Las tools de escritura siguen bloqueadas hasta activar **Permitir acciones de escritura** en Ajustes → Composio Tools. Aun así, cada botón o formulario pide confirmación con los argumentos. Para probar, usa un repositorio privado y desactiva el permiso al terminar.

## Criterio

No conviene exponer las 629 tools de escritura de GitHub de golpe. Se documentan por fases:

1. **Reversibles**: crear y borrar el mismo objeto, o cambiar un estado que se puede deshacer.
2. **Visibles**: issues, comentarios, PRs y releases; dejan rastro aunque se cierren.
3. **Peligrosas**: borran repositorios, secretos, reglas o cambian permisos. No se exponen por defecto.

## Ya documentadas

- [x] `GITHUB_CREATE_AN_ISSUE` — [[GITHUB_CREATE_AN_ISSUE|Crear issue]]
- [x] `GITHUB_CREATE_A_PULL_REQUEST` — [[GITHUB_CREATE_A_PULL_REQUEST|Crear pull request]]
- [x] `GITHUB_CREATE_AN_ISSUE_COMMENT` + `GITHUB_DELETE_ISSUE_COMMENT` — [[GITHUB_CREATE_AN_ISSUE_COMMENT|Comentario]]
- [x] `idPath` para guardar el `id` de una escritura y borrarla después
- [x] Detección de errores HTTP de GitHub (`status >= 400`) como error, no como éxito

## Siguiente fase

### Issues

- [ ] `GITHUB_CLOSE_ISSUE` / `GITHUB_REOPEN_ISSUE`
- [ ] `GITHUB_UPDATE_AN_ISSUE` para título, cuerpo, etiquetas o asignados
- [ ] `GITHUB_ADD_LABELS_TO_AN_ISSUE` / `GITHUB_REMOVE_A_LABEL_FROM_AN_ISSUE`
- [ ] `GITHUB_ADD_ASSIGNEES_TO_AN_ISSUE`
- [ ] `GITHUB_UPDATE_AN_ISSUE_COMMENT` para editar un comentario

### Pull requests

- [ ] `GITHUB_MERGE_A_PULL_REQUEST`
- [ ] `GITHUB_CREATE_A_REVIEW_FOR_A_PULL_REQUEST`
- [ ] `GITHUB_SUBMIT_A_REVIEW_FOR_A_PULL_REQUEST`
- [ ] `GITHUB_UPDATE_A_PULL_REQUEST`
- [ ] `GITHUB_MARK_PULL_REQUEST_READY_FOR_REVIEW`

### Repositorios y releases

- [ ] `GITHUB_CREATE_OR_UPDATE_FILE_CONTENTS` + `GITHUB_DELETE_A_FILE`
- [ ] `GITHUB_CREATE_A_RELEASE` + `GITHUB_DELETE_A_RELEASE`
- [ ] `GITHUB_UPDATE_A_RELEASE`

### Actions

- [ ] `GITHUB_CREATE_A_WORKFLOW_DISPATCH_EVENT`
- [ ] `GITHUB_RE_RUN_A_WORKFLOW`
- [ ] `GITHUB_CANCEL_WORKFLOW_RUN`

## No exponer por defecto

Estas tools pueden destruir datos o cambiar accesos. Si algún día se documentan, deben ir con `variant: danger`, confirmación explícita y un aviso de alcance:

- `GITHUB_DELETE_A_REPOSITORY`
- `GITHUB_TRANSFER_A_REPOSITORY`
- `GITHUB_DELETE_A_REPOSITORY_SECRET` y variables
- `GITHUB_DELETE_A_REPOSITORY_RULESET`
- `GITHUB_DELETE_A_TAG_PROTECTION_STATE_FOR_A_REPOSITORY`
- Cambios de permisos de organización, equipos o colaboradores

## Prueba controlada

Probado en un repositorio privado, sobre un issue de prueba:

1. Crear un comentario con `button`: `id` 746290908.
2. Leerlo con `{{value:comentarioId}}`: mismo `id`.
3. Borrarlo con `GITHUB_DELETE_ISSUE_COMMENT`.
4. Volver a leerlo: `404 Not Found`, ya pintado como error.
5. Repetir con `form`: `id` 746293561, crear y borrar.
6. Desactivar **Permitir acciones de escritura** al terminar.

El comentario no queda en el issue. El `id` vive en memoria y se pierde al recargar, así que crear y borrar deben hacerse en la misma sesión.

## Bloques que faltan

- **Nada imprescindible**: `button`, `actions` y `form` cubren la escritura, y `idPath` resuelve el encadenado.
- **Candidato**: confirmación reforzada para tools destructivas, escribiendo el nombre del repositorio en lugar de un simple botón. Se puede posponer mientras las tools peligrosas no se expongan.
- **Candidato**: `default` de formulario desde frontmatter o desde otra acción, para no repetir `owner`/`repo`.

---
← [[GitHub]] · [[GITHUB_CREATE_AN_ISSUE_COMMENT|Comentario]] · [[Botones]] →
