---
tags:
  - composio
  - bloques
---

# Botones

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

> [!summary] Una acción con argumentos
> Ejecuta cualquier tool, de lectura o de escritura, con variables resueltas al pulsar. El resultado se puede copiar con el botón **Copiar**.

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue desde esta nota
description: Abre un issue en el repositorio con el título de la nota.
confirm: true
variant: primary
args:
  owner: jaminsmoke
  repo: freemings
  title: "{{title}}"
  body: "{{content}}"
```

## Campos

- `tool`: slug de la tool.
- `label`: texto del botón.
- `description`: texto bajo el botón y tooltip.
- `args`: argumentos; las cadenas resuelven [[Variables]].
- `confirm`: pide confirmación antes de ejecutar; por defecto en escritura.
- `variant`: `primary` o `danger`. El resto de valores usa el botón principal.
- `result`: `inline` pinta el resultado en la tarjeta; `notice` solo muestra el aviso y no pinta en línea; `both` hace las dos cosas.
- `successMessage`: aviso personalizado para `notice`/`both`.
- `id`: guarda el resultado para `{{value:id}}`.
- `idPath`: ruta dentro del resultado que se guarda; sin ella se guarda el JSON completo. Con `idPath: id` guardas solo el identificador, útil para encadenar escritura y borrado.
- `insert`: `cursor` o `end`.
- `insertFormat`: `json` (bloque de código, por defecto) o `text`.

## Botón de lectura

No necesita permiso de escritura. El resultado se queda en la tarjeta.

```composio
type: button
tool: GITHUB_GET_THE_AUTHENTICATED_USER
label: Actualizar perfil
description: Consulta el perfil autenticado.
result: inline
```

## Insertar el resultado

`insert: end` añade el resultado al final de la nota del bloque; `insert: cursor` lo pega donde esté el cursor de la nota activa. Con `result: notice` además muestra un aviso.

```composio
type: button
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
label: Insertar repos al final
result: notice
successMessage: Repositorios insertados.
insert: end
insertFormat: json
```

## Encadenar valores

Un botón con `id` guarda su resultado; otro puede usarlo en `args` con `{{value:id}}`. Sirve para encadenar lectura y escritura sin copiar datos a mano. Si solo necesitas un campo, añade `idPath`.

```composio
type: button
tool: GITHUB_GET_THE_AUTHENTICATED_USER
label: Guardar mi perfil
id: perfil
idPath: login
result: notice
successMessage: Perfil guardado en memoria.
```

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue con mi perfil
confirm: true
args:
  owner: jaminsmoke
  repo: freemings
  title: Datos de mi perfil
  body: "Mi perfil: {{value:perfil}}"
```

## Escritura

Las tools con `createHint`, `updateHint` o `destructiveHint` están bloqueadas hasta activar **Permitir acciones de escritura** en Ajustes. Aun así, el bloque pide confirmación salvo que pongas `confirm: false`. Usa `variant: danger` para acciones destructivas. Si la tool devuelve un error HTTP dentro de `data` (`status >= 400`), se pinta como error y no como resultado correcto.

---

← [[Tablas]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Acciones]] →
