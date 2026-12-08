---
tags:
  - composio
  - desarrollo
  - arquitectura
---
# 🏛️ Arquitectura

> [!summary] Decisiones estructurales del plugin
> Esta carpeta guarda las reglas que no se deducen leyendo un archivo suelto: capas, dependencias, dónde vive cada cosa y cómo se prueba. La política de tests es la primera decisión cerrada aquí: [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Tests]].

## Capas de `src/`

```text
src/
  main.ts                 # ciclo de vida del plugin; entrada pública
  api/                    # cliente REST de Composio
  payload/                # sobre de execute, path, colecciones y formato
  frames/                 # marcos de documento (fence composio)
    load/ render/ form/
  lib/                    # utilidades compartidas
  plugin/                 # módulos extraídos de main.ts
  ui/                     # vista Conexiones, ajustes, modales y document bar
  workspaces/             # dominio de la bóveda: paquetes y runtime
    families/             # detección, etiquetas y clasificación de familias
    packages/             # workspace.json, creación, exploración y comandos
    workflows/            # Canvas, motor, nodos, storage y UI del workflow
      canvas/ engine/ nodes/ storage/ ui/ shared/
    workpages/            # formato y vista de .workpage
  i18n/                   # es.ts, en.ts y t()
```

La descripción de cada punto de entrada y el patrón `this: Host` viven en [[Documentación/Desarrollo|Desarrollo]].

## Dependencias

- `lib/` y `payload/` son la base y no importan `obsidian`; así sus tests corren con `bun test` sin bóveda.
- `frames/` consume `payload/` y `lib/`. No debe depender de `workspaces/`.
- `workspaces/` consume `payload/`, `lib/` y sus propios módulos. Dentro, `families/` y `packages/` describen el paquete del vault; `workflows/` y `workpages/` son el runtime y los artefactos. No debe depender de `ui/` ni de `plugin/`.
- `ui/` y `plugin/` son la capa de Obsidian: pueden usar `obsidian`, `main.ts` y los servicios del plugin. La lógica pura que aparezca ahí se extrae a `lib/`, `payload/` o al módulo de dominio correspondiente.
- `i18n/` no importa capas de producto; recibe el idioma de Obsidian desde `main.ts`.
- `main.ts` compone todo. Si crece, se extrae a `plugin/` con el patrón `this: Host`.

## Dónde va cada cosa

| Necesidad | Carpeta |
| --- | --- |
| Llamada HTTP o normalización de la API | `api/` |
| Sobre de `execute`, path, colecciones, tablas | `payload/` |
| Tipo de marco de documento y su render | `frames/` |
| Utilidad sin dependencia de Obsidian | `lib/` |
| Lógica extraída del ciclo de vida | `plugin/` |
| Vista, ajustes, modales, document bar | `ui/` |
| Familia de workspaces | `workspaces/families/` |
| Paquete de workspace (`workspace.json`) | `workspaces/packages/` |
| Motor, Canvas, nodos y UI del workflow | `workspaces/workflows/` |
| Work page | `workspaces/workpages/` |
| Textos de interfaz | `i18n/` |
| Test hermano de un módulo | Junto al módulo, `*.test.ts` |

## Tests

La política canónica es [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Tests]]:

- **SourceSide:** el test vive al lado del archivo que representa, con el mismo nombre y extensión `.test.ts`.
- **SourceMirror:** el test representa el archivo actual. Si el archivo cambia, su test se actualiza en el mismo commit; no se conserva una expectativa de una versión anterior.

El mapa de cobertura y los huecos pendientes están en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]]. La carpeta raíz `test/` ya no existe: no se vuelve a crear.

## Decisiones relacionadas

- [[Documentación/Desarrollo/Backlog/Fichas/Política de tests SourceSide y Source Mirror|P38]] — migración y política inicial.
- [[Documentación/Desarrollo/Backlog/Fichas/Higiene de src tras monolitos e i18n|P28]] — shared, cachés y límites.
- [[Documentación/Desarrollo/Marcos/Marcos|Marcos]] — capa de marcos de documento.
- [[Documentación/Desarrollo/Backlog/Fichas/Separar payload de tools y frames de documento|P29]] — frontera `payload/` vs `frames/`.
