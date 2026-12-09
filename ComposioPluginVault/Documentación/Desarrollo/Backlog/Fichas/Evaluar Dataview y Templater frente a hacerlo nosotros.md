---
estado: Hecho
prioridad: Media
area: Desarrollo
tipo: Investigación
esfuerzo: S
orden: 435
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Integraciones opcionales con plugins de Obsidian]]"
  - "[[Instalación asistida de plugins recomendados]]"
propuesta: P55
origen: Decidir si merece la pena integrar Dataview/Templater o hacerlo nosotros
cssclasses:
  - backlog
---

# Evaluar Dataview y Templater frente a hacerlo nosotros

> [!success] Decisión 2026-12-09
> **Dataview: sí**, con un adaptador pequeño y un nodo piloto. **Templater: no clonar**; si hace falta, crear una plantilla nativa simple. El coste de reproducir Dataview es muy superior al de integrarlo; el de reproducir Templater es alto y además ejecuta código arbitrario.

## Contexto / Problema

> [!info] Situación actual
> P52 dejó detección y consentimiento; P54, instalación asistida experimental. Falta decidir si los adaptadores de [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]] compensan frente a implementar algo propio.

## Qué aporta cada plugin

> [!info] Dataview
> API de plugin en `app.plugins.plugins.dataview.api` y documentación pública:
> `dv.pages(source)`, `dv.page(path)`, `dv.array`, `dv.query/tryQuery`, `dv.queryMarkdown`, `dv.table`, `dv.markdownTable`, `dv.tryEvaluate`.
> Encima hay un lenguaje DQL con fuentes, `FROM`, `WHERE`, `SORT`, `GROUP BY`, `FLATTEN`, expresiones, enlaces, tareas y un índice de la bóveda.
>
> **Lo que usaríamos:** consultar notas por carpeta/tag/frontmatter y entregar filas o Markdown a un workflow.

> [!warning] Templater
> Define un lenguaje de plantillas con variables, funciones y ejecución de JavaScript/commandos del sistema. Su propio README avisa de que ejecutar código de fuentes no confiables es peligroso.
>
> **Lo que usaríamos:** crear una nota con una plantilla del usuario a partir de una salida.

## Comparación de costes

| Necesidad | Con plugin | Hacerlo nosotros | Veredicto |
| --- | --- | --- | --- |
| Consultar notas por tag/carpeta/frontmatter | Adaptador de ~200–300 LOC + tipos + errores + tests | ~300–500 LOC para un subconjunto (MetadataCache, filtros, sort, proyección), sin DQL ni expresiones | **Dataview** |
| DQL, `GROUP BY`, `FLATTEN`, expresiones y enlaces | Ya existe y está probado | Meses de trabajo y mantenimiento | **Dataview** |
| Renderizar tabla/lista/Markdown desde una consulta | `dv.queryMarkdown`, `dv.table` | Ya tenemos tabla/list/Markdown propios; falta la consulta | **Dataview + render propio** |
| Crear nota desde plantilla simple | Adaptador a API poco documentada | ~100–200 LOC con placeholders propios | **Nativo** |
| Lenguaje Templater completo + JS | Ya existe, pero es código arbitrario | No viable y con riesgo de seguridad | **No clonar** |

## Coste de integración

> [!warning] Dataview
> - API de plugin estable en la práctica, pero no es API oficial de Obsidian.
> - Hay que declarar tipos mínimos y probar con un host simulado.
> - Si falta o el usuario no dio opt-in: error local en el nodo, no en todo el plugin.
> - Mantenimiento bajo/medio; el coste grande lo asume Dataview.

> [!warning] Templater
> - La API de integración es menos pública y más sujeta a cambios.
> - Las plantillas pueden ejecutar JavaScript y comandos: consentimiento y soporte pesan más.
> - Para “rellenar una nota con la salida” no hace falta Templater; una plantilla nativa con `{{campo}}` cubre el 80%.

## Decisión

> [!tip] Seguir solo con Dataview
> - **P53** se reduce a un adaptador de Dataview y un nodo piloto: consulta DQL → filas.
> - **Templater no se clona.** Se mantiene la detección/consentimiento; si aparece una necesidad real, se hace una plantilla nativa simple o un adaptador mínimo, no un motor de plantillas.
> - El instalador experimental de P54 se queda como está: apagado por defecto.

## Piloto propuesto

> [!todo] Dataview MVP
> - Nodo `dataview` con `query` (LIST/TABLE), `limit` y salida de filas normalizadas.
> - Si no hay Dataview, opt-in o consulta válida: error claro en el nodo.
> - Tests con un `dv` simulado; sin instalar nada real.
> - Medir después: ¿se usa?, ¿errores de API?, ¿mantenimiento? Si no se usa, se retira sin deuda.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Adaptadores de Dataview y Templater|P53]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Integraciones opcionales con plugins de Obsidian|P52]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Instalación asistida de plugins recomendados|P54]].
> - API de Dataview: `docs/docs/api/code-reference.md` en su repo.
> - Templater: aviso de ejecución de JavaScript en su README.

## Implementación

> [!example]- Cierre 2026-12-09
> Evaluación cerrada sin cambios de código. Se descarta clonar Dataview o Templater; P53 queda como piloto de Dataview y Templater se aparca.
