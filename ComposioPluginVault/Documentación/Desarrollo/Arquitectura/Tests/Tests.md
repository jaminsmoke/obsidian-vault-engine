---
tags:
  - composio
  - desarrollo
  - arquitectura
  - tests
aliases:
  - SourceSide
  - Source Mirror
---
# 🧪 Tests

> [!summary] La política en una frase
> Cada test vive **al lado** del archivo que representa (**SourceSide**) y se mantiene como un **espejo** de la versión actual de ese archivo (**SourceMirror**). No hay carpeta raíz `test/`.

## Las dos reglas

### SourceSide

- El test de `src/core/runtime/cache/disk-cache.ts` es `src/core/runtime/cache/disk-cache.test.ts`.
- El test de `src/modules/workspaces/workflows/engine/run.ts` es `src/modules/workspaces/workflows/engine/run.test.ts`.
- Mismo nombre, misma carpeta, extensión `.test.ts`.
- El test importa el módulo que representa de forma directa (`./disk-cache`, `./run`), no un barrel ni una ruta centralizada.
- Si un test cubre un flujo de varios módulos, se nombra y se coloca junto al **módulo que orquesta** el flujo. Si empieza a cubrir dos módulos sin relación, se parte.
- No se crea `test/` en la raíz. Tampoco se crean carpetas `__tests__` centralizadas.

### SourceMirror

- El test describe el contrato **actual** del archivo, no una versión antigua.
- Si el archivo gana una función, una rama, un error o un caso límite, el test crece en el mismo commit.
- Si el archivo cambia de comportamiento, se actualizan las expectativas; no se deja el test en rojo ni se conserva la expectativa vieja “por si acaso”.
- Si se renombra o mueve el archivo, se renombra o mueve su test y se actualizan sus imports.
- Si se borra comportamiento, se borran sus tests. Un test que ya no representa al archivo es deuda, no cobertura.
- El objetivo no es un porcentaje de líneas: es que al leer un archivo se pueda leer su test al lado y ver que ambos hablan de lo mismo.

## Qué se prueba

> [!todo] Candidatos naturales
> - Funciones puras, parsers, serializadores, formateadores y validadores.
> - Políticas y reglas de negocio (`execution-policy`, `safe-mode`, `scoped-key`, `secrets`, `settings-mapping`).
> - Motor de workflows, nodos, inputs/outputs, storage, Canvas (formato, grafo, rewrite).
> - `payload/` (sobre de execute, path, colecciones, tablas).
> - Paridad de claves `es` / `en` y textos con variables.
> - Cachés, límites, tiempos y utilidades de path sin Obsidian.

> [!warning] Exentos por ahora
> - `src/main.ts`: ciclo de vida; se cubre con pruebas de humo en Obsidian y con los módulos extraídos.
> - `types.ts`, barrels `index.ts`, CSS y assets: no tienen comportamiento propio.
> - `src/ui/**`, `src/host/**`, `src/modules/documents/frames/render/**`, `src/modules/documents/frames/load/**`, `src/modules/documents/frames/form/**` y la mayor parte de `src/modules/documents/frames/*`: dependen de DOM u Obsidian. Se prueban a mano o se extrae la lógica pura a `lib/`/`payload/` y entonces se le añade test hermano.
> - La lista exacta de módulos sin test hermano está en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]]. Estar en esa lista no siempre es un fallo: puede ser un exento justificado.

## Fixtures

- Los datos de prueba van en la carpeta `fixtures/` más cercana al test que los usa: `src/modules/workspaces/workflows/fixtures/workflows/`, `src/modules/workspaces/workflows/fixtures/workpages/`, `src/modules/workspaces/workflows/fixtures/workspaces/`.
- Un fixture compartido por varios tests vive en el ancestro común (`src/modules/workspaces/workflows/fixtures/`), no en una carpeta raíz de tests.
- Los fixtures son datos, no código del plugin. No se importan desde `src/` de producción.
- Al mover un test, se mueven sus fixtures y se actualizan las rutas con `import.meta.dir` o rutas relativas explícitas.

## Ciclo de vida

| Cambio | Qué hacer |
| --- | --- |
| Nuevo módulo con lógica | Crear `archivo.test.ts` al lado, con al menos un caso por rama pública. |
| Nueva función o rama | Añadir el caso al test hermano en el mismo commit. |
| Cambio de comportamiento | Actualizar expectativas y nombres de test; no dejar el test como histórico. |
| Renombrar o mover | Renombrar/mover el test y corregir imports y fixtures. |
| Borrar comportamiento | Borrar sus tests y fixtures huérfanos. |
| Módulo exento | Anotarlo en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] con el motivo. |
| Test que crece demasiado | Partirlo por módulo, no por “tipo de test”. |

## Convenciones de escritura

- `describe` agrupa el módulo o la función; `test` describe un comportamiento observable.
- Los nombres de test van en español, como el resto de la suite.
- Un test no depende del orden de otro. Si necesita idioma, usa `withLocale("es", () => …)` o `setLocaleOverride` con limpieza en `afterEach`.
- No se mockea `obsidian` si el módulo se puede sacar a `lib/` sin esa dependencia. Si hace falta, el mock se declara al principio del archivo y se limpia.
- Los tests pueden usar `Bun.YAML`, `Bun.file` y `bun:test`; el proyecto ya corre con bun.
- No se usan snapshots gigantes ni expectativas de texto completo si una parte estable y otra variable; se afirma lo que importa del contrato.

## Herramientas

```bash
bun test          # descubre src/**/*.test.ts
bun run build     # tsc -noEmit + esbuild; los tests también se typechequean
bun run lint      # eslint incluye los tests por el tsconfig
```

- `tsconfig.json` incluye `src/**/*.ts`, así que un test hermano también pasa por TypeScript. Si un test no compila, el build falla: es intencional.
- `eslint.config.mjs` no necesita una entrada especial para tests: viven dentro de `src/`.
- CI (`.github/workflows/ci.yml`) y el hook de pre-commit ya ejecutan tests, build y lint; no hay comando nuevo que recordar.
- El bundle de producción solo entra por `src/main.ts`; los tests no se empaquetan en `main.js`.

## Checklist de revisión

> [!success] Antes de dar por bueno un cambio
> - [ ] ¿El archivo tocado tiene su `*.test.ts` hermano, o está justificado como exento?
> - [ ] ¿El test importa el módulo directo y no un barrel?
> - [ ] ¿He añadido casos para las ramas nuevas y he quitado los que ya no representan al archivo?
> - [ ] ¿Los fixtures siguen junto al test que los usa?
> - [ ] ¿`bun test`, `bun run build` y `bun run lint` pasan?
> - [ ] ¿He actualizado [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] si cambió el mapa?

## Antipatrones

- Un test en `test/` o en `__tests__/` que importa `../src/...`.
- Un test que sigue afirmando el comportamiento anterior después de un cambio.
- Un test que solo comprueba que una función “no lanza” sin afirmar el resultado.
- Un test que cubre tres módulos sin relación y se queda en el módulo equivocado.
- Un fixture en la raíz usado por un solo test.
- Un módulo nuevo sin test ni motivo de exención anotado.

## Estado

La migración inicial está cerrada en [[Documentación/Desarrollo/Backlog/Fichas/Política de tests SourceSide y Source Mirror|P38]]: 34 tests movidos desde `test/`, fixtures reubicados y build/lint/tests en verde. Los huecos puros que quedan se listan en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]] y se atacarán por área, no en una mega-migración.
