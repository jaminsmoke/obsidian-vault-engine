---
tags:
  - composio
  - bloques
---

# Variables

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

> [!summary] Datos de la nota en el momento de ejecutar
> Las variables se resuelven al refrescar un valor o al pulsar un botón, y solo dentro de `args`.

## Disponibles

- `{{title}}` — nombre de la nota.
- `{{file}}` — nombre con extensión.
- `{{path}}` — ruta dentro de la bóveda.
- `{{content}}` — nota completa, con frontmatter.
- `{{body}}` — nota sin frontmatter.
- `{{selection}}` — texto seleccionado en la nota.
- `{{date}}` — fecha local.
- `{{time}}` — hora local.
- `{{datetime}}` — fecha y hora.
- `{{frontmatter.clave}}` — propiedad del frontmatter; solo el primer nivel.
- `{{value:id}}` — valor guardado por un bloque con `id`: el JSON completo de una acción o el campo indicado en `idPath`.

## Dónde se resuelven

Solo en las cadenas de `args` de bloques y botones. No se resuelven en `path`, `template`, `item`, `subtitle`, `link`, `columns` ni en la variante inline `composio:`, cuyos `args.*` son literales. Una variable desconocida se deja tal cual, así que un `{{owner}}` sin valor llegará literalmente a la tool.

## Frontmatter, fecha y selección

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue con la selección
confirm: true
args:
  owner: "{{frontmatter.owner}}"
  repo: "{{frontmatter.repo}}"
  title: "Nota del {{date}}"
  body: "{{selection}}"
```

Si el frontmatter no tiene `owner` o `repo`, el botón ejecutará la tool con el texto literal `{{frontmatter.owner}}`. Conviene comprobar las propiedades antes.

## Encadenar con value:id

```composio
type: button
tool: GITHUB_GET_THE_AUTHENTICATED_USER
label: Guardar perfil
id: perfil
idPath: login
result: notice
successMessage: Perfil guardado.
```

```composio
type: button
tool: GITHUB_CREATE_AN_ISSUE
label: Crear issue con el perfil
confirm: true
args:
  owner: jaminsmoke
  repo: Freemings
  title: Datos de mi perfil
  body: "Mi perfil: {{value:perfil}}"
```

Con `idPath` guardas un solo campo (por ejemplo, el `id` de un comentario) y evitas pasar el JSON entero. `{{value:id}}` vive en la memoria de la sesión del plugin: se pierde al recargar Obsidian y no se comparte entre notas. `{{content}}` puede ser muy largo; para un issue suele ser suficiente, pero `{{body}}` o `{{selection}}` suelen dar un resultado más limpio.

---

← [[Formularios]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Refresco y caché]] →
