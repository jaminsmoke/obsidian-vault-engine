---
estado: Por hacer
prioridad: Baja
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 200
creado: 2026-12-08
depende_de: []
propuesta: P17
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Registrar un log de ejecuciones en memoria

## Contexto / Problema

> [!info] Situación actual
> No hay forma de saber qué tools lanzó cada nota o bloque, ni cuándo ni con qué cuenta. Los bloques de lectura se ejecutan solos al abrir una nota (`src/main.ts:89-115`).
>
> **Hoy en el código**
> Todas las llamadas de herramienta pasan por `ComposioClient.execute` (`src/api/composio.ts:304-320`), pero llegan desde cinco sitios distintos: el panel, los bloques (`src/blocks/base.ts:137`, `:176`, `:301`, `:1313`), el código inline (`src/main.ts:176-235`) y los workflows (`src/workflows/engine/controller.ts:87`). El cliente no sabe quién lo llama.

## Por qué importa

> [!warning] Impacto
> Los bloques de lectura se ejecutan solos al abrir una nota: una nota ajena, o una escrita por un agente, puede lanzar consultas sin que se vea. Con un registro se puede comprobar qué lanzó cada nota, cuándo y con qué cuenta, y se verifica que el modo seguro y los límites del servidor hacen lo que dicen.

## Propuesta

> [!tip] Qué haremos
> Registrar en memoria, sin persistir en disco, cada ejecución: tool, cuenta, origen (panel, bloque, inline, workflow) y hora. Mostrarlo en el panel o en Ajustes con opción de copiar sin datos sensibles.
>
> **Diseño propuesto**
> - `ExecutionLog` en `src/lib/` con un buffer circular de 200 entradas: hora, `tool`, cuenta (alias, no ID), origen (panel, bloque, inline, workflow) y nota de origen. No se guardan argumentos ni resultados.
> - Registrar desde el cliente con un parámetro `origin` opcional en `execute()` y rellenarlo en cada llamador.
> - Visor: comando «Ver registro de ejecuciones» y una pestaña del panel. «Copiar» exporta tool, cuenta y origen, sin las rutas de las notas.
> - Solo en memoria: se borra al cerrar Obsidian y al cambiar de cuenta.
>
> **Pregunta abierta:** ¿se guardan los nombres de los argumentos (sin valores) para saber qué se pidió? Propongo que no, para no filtrar nada por accidente.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] El log muestra las últimas ejecuciones de la sesión con su origen.
> - [ ] No se registran claves, cabeceras de autenticación ni argumentos sensibles.
> - [ ] Se borra al cerrar Obsidian.
> - [ ] Cada llamada a `execute` queda registrada con el origen correcto, incluidas las de bloques inline y workflows.
> - [ ] El buffer descarta las entradas más antiguas al pasar de 200 y los tests cubren el límite.
> - [ ] El texto copiado no contiene rutas de notas, argumentos ni resultados.

## Plan / Tareas

> [!abstract] Pasos
> <!-- Pasos de implementación, en orden. -->
>
> - [ ] Escribir `ExecutionLog` con tests (límite, orden, borrado).
> - [ ] Añadir `origin` a `ComposioClient.execute` y registrar dentro del cliente (`composio.ts:304-320`).
> - [ ] Rellenar `origin` en los cuatro llamadores (panel, `base.ts`, `main.ts`, `controller.ts`).
> - [ ] Crear el visor (pestaña del panel o modal) y el comando de la paleta.
> - [ ] Borrar el registro al cambiar de cuenta (`refreshContext`, `main.ts:736`).
> - [ ] Probar a mano abriendo una nota con varios bloques.

## Verificación

> [!success] Antes de cerrar
> - [ ] Tests pasan
> - [ ] Build OK
> - [ ] Probado en Obsidian
> - [ ] Docs / changelog actualizados
> - [ ] Revisión de seguridad (si aplica)

## Documentación / Enlaces

> [!note] Enlaces
> - Obsidian: [`ItemView`](https://docs.obsidian.md/Reference/TypeScript+API/ItemView) y [`Modal`](https://docs.obsidian.md/Reference/TypeScript+API/Modal)
> - [[Seguridad]]
> - Relacionadas: [[Modo seguro para bloques en notas no confiables]] e [[Imponer límites de toolkits y escritura en el servidor]]; el inspector de workflows ([[Inspeccionar nodos y ejecuciones]]) es independiente: allí se mira un flujo y aquí las llamadas del plugin.

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
>
> ### Resumen de lo implementado
>
> ### Archivos / commits / PR
>
> ### Decisiones y desviaciones
>
> ### Pendiente / seguimiento
>
> ### Fecha de cierre y versión
