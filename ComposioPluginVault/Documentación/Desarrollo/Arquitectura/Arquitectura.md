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
  core/                   # base compartida por módulos y UI
    composio/             # cliente, catálogo, tools, ejecución y ajustes
      client.ts catalog.ts user-ids.ts
      execution/ tools/ settings/
    data/                 # path, colección, formato, tabla, guards, json, posix
      index.ts guards.ts json.ts collection.ts
      paths/ format/
    security/             # cifrado, secretos, claves y modo seguro
      keys/ policy/
    runtime/              # caché, límites, tiempos, errores, vault y release notes
      errors.ts open-external.ts release-notes.ts vault-path.ts
      cache/ time/
    i18n/                 # es.ts, en.ts y t()
  integrations/           # detección de plugins de terceros; adaptadores futuros
    plugins.ts installer.ts
  host/                   # servicios del ciclo de vida del plugin
  modules/                # capacidades de producto
    documents/            # marcos de documento (fence composio)
      inline-render.ts load-cache.ts
      insertion/
      frames/
        inline-editor.ts
        base/ entrypoints/ shared/ form/ load/ render/
    workspaces/           # paquetes del vault y runtime
      families/
      packages/
        manifest/ lifecycle/ ui/
      workflows/
        canvas/ engine/ nodes/ storage/ shared/
        ui/               # card/ inspector/ picker.ts
      workpages/
  ui/                     # vista Conexiones, ajustes y modales
```

La descripción de cada punto de entrada y el patrón `this: Host` viven en [[Documentación/Desarrollo|Desarrollo]].

## Dependencias

- `core/` es la base compartida. `data` y `composio` no dependen de módulos; solo los adaptadores (`composio/client`, `security/secrets`, `runtime/vault-path`) importan `obsidian`.
- `modules/documents/` consume `core/composio/`, `core/data/`, `core/security/`, `core/runtime/` y `core/i18n/`. No debe depender de `modules/workspaces/`.
- `modules/workspaces/` consume la misma base y sus propios módulos. Dentro, `families/` y `packages/` describen el paquete del vault; `workflows/` y `workpages/` son el runtime y los artefactos. No debe depender de `ui/` ni de `host/`.
- `ui/` y `host/` son la capa de Obsidian: pueden usar `obsidian`, `main.ts` y los servicios del plugin. La lógica pura que aparezca ahí se extrae a `core/` o al módulo de dominio correspondiente.
- `core/i18n/` no importa capas de producto; recibe el idioma de Obsidian desde `main.ts`.
- `main.ts` compone todo. Si crece, se extrae a `host/` con el patrón `this: Host`.

## Dónde va cada cosa

| Necesidad | Carpeta |
| --- | --- |
| Cliente HTTP, catálogo, tools y ejecución | `core/composio/` |
| Path, colecciones, formato y tablas | `core/data/` |
| Cifrado, secretos, claves y modo seguro | `core/security/` |
| Caché, límites, tiempos, errores y vault | `core/runtime/` |
| Tipo de marco de documento y su render | `modules/documents/frames/` |
| Barra, inserción y render inline de documentos | `modules/documents/` |
| Lógica del ciclo de vida del plugin | `host/` |
| Vista, ajustes y modales | `ui/` |
| Familia de workspaces | `modules/workspaces/families/` |
| Paquete de workspace (`workspace.json`) | `modules/workspaces/packages/` |
| Motor, Canvas, nodos y UI del workflow | `modules/workspaces/workflows/` |
| Work page | `modules/workspaces/workpages/` |
| Textos de interfaz | `core/i18n/` |
| Test hermano de un módulo | Junto al módulo, `*.test.ts` |

## Tests

La política canónica es [[Documentación/Desarrollo/Arquitectura/Tests/Tests|Tests]]:

- **SourceSide:** el test vive al lado del archivo que representa, con el mismo nombre y extensión `.test.ts`.
- **SourceMirror:** el test representa el archivo actual. Si el archivo cambia, su test se actualiza en el mismo commit; no se conserva una expectativa de una versión anterior.

El mapa de cobertura y los huecos pendientes están en [[Documentación/Desarrollo/Arquitectura/Tests/Cobertura actual|Cobertura actual]]. La carpeta raíz `test/` ya no existe: no se vuelve a crear.

## Workspaces

El modelo de paquetes del vault tiene su propia carpeta. Los workflows y las work pages viven dentro de un workspace:

- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workspaces|Workspaces]] — paquete, manifiesto, family, ciclo de vida y ejemplo.
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Workflows|Workflows]] — formato, editor y ejecución.
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workflows/Familias de nodos|Familias de nodos]] — cinco familias, destinos, colores y cabeceras.
- [[Documentación/Desarrollo/Arquitectura/Workspaces/Workpages/Workpages|Workpages]] — formato, secciones, banner y ejecución.

## Decisiones relacionadas

- [[Documentación/Desarrollo/Backlog/Fichas/Política de tests SourceSide y Source Mirror|P38]] — migración y política inicial.
- [[Documentación/Desarrollo/Backlog/Fichas/Higiene de src tras monolitos e i18n|P28]] — shared, cachés y límites.
- [[Documentación/Desarrollo/Marcos/Marcos|Marcos]] — capa de marcos de documento.
- [[Documentación/Desarrollo/Backlog/Fichas/Separar payload de tools y frames de documento|P29]] — frontera `payload/` vs `frames/`.
