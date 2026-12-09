---
estado: Hecho
prioridad: Media
area: Workflows
tipo: Investigación
esfuerzo: S
orden: 475
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Consolidar la integración con Dataview]]"
  - "[[Piloto real de Dataview en un workflow]]"
propuesta: P63
origen: Buscar más superficies para Dataview y evaluar una integración real con Templater
cssclasses:
  - backlog
---

# Nuevas integraciones de Dataview y Templater

> [!success] Revisión 2026-12-09
> Dataview tiene dos huecos que sí aportan: **opciones de formulario** y **probar consultas en el inspector**. En Templater, la integración que compensa es **crear una nota desde una plantilla con datos de un workflow**; no clonar su lenguaje ni ejecutar plantillas sin consentimiento.

## Contexto / Problema

> [!info] Situación actual
> P53–P62 cerraron Dataview en workflows, con parámetros, origen, inspector, `TASK` y el piloto de cobertura. La integración funciona, pero solo se usa dentro de un nodo `dataview`.
>
> Templater está detectado, con consentimiento e instalación, pero **no tiene adaptador**: el texto de consentimiento promete «crear notas con tus plantillas a partir de resultados de workflows» y hoy no hay forma de hacerlo.

## Auditoría de Dataview

| Superficie | ¿Aporta? | Decisión |
| --- | --- | --- |
| Opciones de un `select` de formulario | Sí: hoy `optionsFrom` solo lee tools; una consulta DQL permite elegir notas, proyectos o tags de la bóveda. | **P64**. |
| Probar la consulta desde el inspector | Sí: hoy hay que ejecutar el workflow entero para ver si la DQL funciona. | **P65**. |
| Bloque/frame `dataview` propio | No: Dataview ya tiene bloques nativos y mejor render. Un wrapper solo añade mantenimiento. | Rechazado. |
| Secciones Dataview en work pages JSON | Bajo: las work pages Markdown ya pueden incrustar Dataview; los JSON son un caso menor. | Aparcado. |
| Catálogo de tools con `dv.pages` | No: el catálogo es core, se cachea y debe funcionar sin Dataview. | Rechazado (ya en P56). |
| Opciones dinámicas de `inputs` del workflow | No hay formulario genérico de inputs; los paneles pasan `with`. | No aplica. |

## Auditoría de Templater

> [!info] API real (Templater 2.27.0)
> `app.plugins.plugins["templater-obsidian"].templater` expone:
> - `create_new_note_from_template(template: TFile | string, folder?, filename?, open?)`.
> - `write_template_to_file`, `append_template_to_active_file`, `overwrite_file_commands`.
>
> Probado en la bóveda con un template string: `Hola <% tp.file.title %>` creó `TMP-Templater/Prueba.md` con `Hola Prueba`. La API sirve y acepta contenido ya resuelto, así que podemos sustituir nuestros placeholders y dejar que Templater procese su propio `<% ... %>`.

| Uso de Templater | ¿Aporta? | Decisión |
| --- | --- | --- |
| Crear una nota desde plantilla con datos del workflow | Sí: es el uso prometido; cubre plantillas complejas, funciones y prompts. | **P66**. |
| Añadir/sobrescribir una nota existente | Útil, pero amplía superficie y riesgo de pérdida. | Fuera del MVP; otra ficha si aparece. |
| Clonar el lenguaje o ejecutar su JS nosotros | No: unsafe y costoso. | Rechazado. |
| Plantilla nativa `{{campo}}` sin Templater | Sirve para casos simples, pero no para funciones/prompts. | Fallback futuro, no ahora. |

> [!warning] Seguridad
> Templater puede ejecutar JavaScript y comandos del sistema. La integración debe:
> - Exigir `integrations.templater` y no instalar nada en silencio.
> - Usar solo plantillas del usuario; nunca contenido de una tool como plantilla.
> - **Escapar `<%` en los valores sustituidos**, para que una respuesta de una tool no se convierta en código de Templater.
> - Documentar el riesgo en el consentimiento y en la guía.

## Reparto por releases

> [!tip] Plan
> | Release | Fichas | Tema |
> | --- | --- | --- |
> | **0.5.53** ✅ | [[Documentación/Desarrollo/Backlog/Fichas/Opciones de formulario desde Dataview|P64]] + [[Documentación/Desarrollo/Backlog/Fichas/Probar consultas de Dataview desde el inspector|P65]] | Dataview como fuente de datos de formularios y autoría. |
> | **0.5.54** ⏳ | [[Documentación/Desarrollo/Backlog/Fichas/Crear notas con Templater desde workflows|P66]] | Templater con un nodo de creación de notas, sin clonar su motor. |

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Auditoría de superficies de Dataview completada.
> - [x] API de Templater verificada en la bóveda real.
> - [x] Riesgos de seguridad de Templater identificados.
> - [x] Fichas P64–P66 creadas con alcance y release.
> - [x] Reparto 0.5.53 / 0.5.54 acordado.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Revisar formularios, inspector, bloques, work pages y catálogo.
> - [x] Revisar la API pública de Templater y probar una plantilla string.
> - [x] Decidir qué se integra y qué se rechaza.
> - [x] Crear las fichas hijas.
> - [x] Implementar P64 y P65; P66 queda pendiente.

## Verificación

> [!success] Antes de cerrar
> - [x] Cada ficha hija tiene criterios y verificación propios.
> - [x] El reparto respeta dependencias y riesgo.
> - [x] No hay cambios de código en esta revisión.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Opciones de formulario desde Dataview|P64]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Probar consultas de Dataview desde el inspector|P65]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Crear notas con Templater desde workflows|P66]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Consolidar la integración con Dataview|P56]] — plan anterior.
> - [[Documentación/Desarrollo/Backlog/Fichas/Evaluar Dataview y Templater frente a hacerlo nosotros|P55]] — decisión original sobre Templater.
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Cierre parcial 2026-12-09 — 0.5.53
> P64 y P65 hechas y publicadas. Queda P66 (Templater) para 0.5.54. La integración de Templater se limita a crear notas; añadir/sobrescribir queda fuera del MVP.
