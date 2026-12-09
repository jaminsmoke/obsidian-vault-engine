---
tags:
  - composio
  - marcos
  - bloques
aliases:
  - Bloques
---
# 🧱 Marcos

> [!summary] Lo que se escribe dentro de una nota
> Un **marco de documento** (*document frame*) es un tipo del procesador `composio`. Todos comparten caché por `tool + args`, TTL, refresco, variables y permiso de escritura. En el código viven en `src/modules/documents/frames/`.

## Estado

Implementados: `value`, `fields`, `list`, `table`, `chart`, `timeline`, `button`, `actions` y `form`, más la opción `insert` en botones y el botón de copiar en resultados.

Limitación conocida:

- En Live Preview solo se renderizan los marcos visibles al hacer scroll; los de fuera de pantalla se cargan al hacerse visibles.

## Tipos

Las notas se agrupan por familia, en una carpeta cada una:

### [[Valores]]

- [[Valores]] — un dato de un GET, con formato y refresco (`type: value`).
- [[Campos]] — varios datos de una llamada, en filas (`type: fields`).

### Colecciones

- [[Listas]] — arrays con plantilla por elemento (`type: list`).
- [[Tablas]] — arrays en columnas, con formatos y enlaces (`type: table`).
- [[Gráficos]] — arrays numéricos en barras o línea (`type: chart`).
- [[Cronologías]] — actividad con fecha relativa (`type: timeline`).

### [[Acciones]]

- [[Botones]] — una acción con argumentos, confirmación e inserción (`type: button`).
- [[Formularios]] — campos rellenables que alimentan una tool (`type: form`).
- [[Acciones]] — varios botones en una fila (`type: actions`).

## Comportamiento común

- [[Variables]] — título, contenido, selección, fecha, frontmatter.
- [[Refresco y caché]] — TTL, refresco al abrir y manual.
- `account` selecciona una cuenta por su alias o ID, fuera de `args`. En inline se escribe `account=personal`. En `actions`, cada botón puede indicar su propia cuenta. Las opciones de un formulario (`optionsFrom`) heredan la cuenta para herramientas de la misma app o pueden indicar una cuenta propia.

## Ejemplos

No hay un recetario genérico: cada ejemplo vive en la ficha de su herramienta, en [[Conexiones]]. Por ejemplo, [[GITHUB_GET_THE_AUTHENTICATED_USER|Perfil]] para `value` e inline, [[GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER|Repositorios]] para `list`, [[GITHUB_GET_A_REPOSITORY|Repositorio]] para `fields` y [[GITHUB_CREATE_A_PULL_REQUEST|Crear pull request]] para `form`.

## Presentación

- `plain: true` quita la tarjeta, la cabecera y el estado; deja solo el contenido.
- Para meter un dato dentro de una frase, usa [[Inline]]; `plain: true` deja solo el contenido en los marcos cercados.

## Revisión

- [[Revisión de marcos]] — estado completo, descartados y limitaciones. Tablero visual: `Revisión de marcos.canvas`.

## Añadir un tipo

El código se divide por familias en `src/modules/documents/frames/`: `values.ts` para `value` y `fields`, `collections.ts` para `list`, `table`, `chart` y `timeline`, y `actions.ts` para `button`, `actions` y `form`. La lógica compartida está en `base.ts` y `factory.ts` elige la clase según `type`. La documentación sigue la misma organización en esta carpeta. Para una tool concreta, la ficha va en [[Conexiones]].

## Capas

El **payload** de `execute` (path, colecciones, errores del sobre) vive en `src/core/payload/` y lo comparten marcos, workflows y panel. El fence `` ```composio `` no cambia. Seguimiento cerrado: [[Separar payload de tools y frames de documento]].
