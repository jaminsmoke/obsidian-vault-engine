---
estado: Hecho
prioridad: Baja
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 200
creado: 2026-12-08
cerrado: 2026-12-08
depende_de: []
propuesta: P17
origen: Revisión seguridad Composio 2026-12-08
cssclasses:
  - backlog
---

# Registrar un log de ejecuciones en memoria

> [!success] Hecho 2026-12-08
> Buffer circular 200 + modal/comando; `origin` en todos los `execute`; sin args ni rutas al copiar.

## Contexto / Problema

> [!info] Situación actual
> No hay forma de saber qué tools lanzó cada nota o bloque, ni cuándo ni con qué cuenta.

## Por qué importa

> [!warning] Impacto
> Los bloques de lectura se ejecutan solos al abrir una nota: con un registro se puede comprobar qué lanzó cada nota y verificar modo seguro / límites.

## Propuesta

> [!tip] Qué haremos
> Registrar en memoria cada ejecución: tool, cuenta (alias), origen y hora. Visor con copiar sin datos sensibles.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] El log muestra las últimas ejecuciones de la sesión con su origen.
> - [x] No se registran claves, cabeceras de autenticación ni argumentos sensibles.
> - [x] Se borra al cerrar Obsidian.
> - [x] Cada llamada a `execute` queda registrada con el origen correcto, incluidas las de bloques inline y workflows.
> - [x] El buffer descarta las entradas más antiguas al pasar de 200 y los tests cubren el límite.
> - [x] El texto copiado no contiene rutas de notas, argumentos ni resultados.

## Plan / Tareas

> [!abstract] Pasos
>
> - [x] `ExecutionLog` con tests.
> - [x] `origin` en `ComposioClient.execute` y llamadores.
> - [x] Modal + comando + botón en Ajustes.
> - [x] Borrar al cambiar cuenta/clave.
> - [x] Docs / release notes.

## Verificación

> [!success] Antes de cerrar
> - [x] Tests pasan
> - [x] Build OK
> - [ ] Probado en Obsidian (tras release)
> - [x] Docs / changelog actualizados
> - [x] Revisión de seguridad: sin args/IDs de cuenta en el buffer; copiar sin rutas

## Documentación / Enlaces

> [!note] Enlaces
> - [`docs/security.md`](https://github.com/jaminsmoke/obsidian-composio-tools/blob/main/docs/security.md)
> - Relacionadas: [[Modo seguro para bloques en notas no confiables]], [[Inspeccionar nodos y ejecuciones]]

## Implementación

> [!example]- Cierre 2026-12-08
>
> ### Resumen de lo implementado
> `src/core/composio/execution/execution-log.ts`, registro en `execute`, origen en panel/bloque/inline/workflow, `ExecutionLogModal`, comando y botón en Ajustes.
>
> ### Decisiones y desviaciones
> - Sin nombres de argumentos (como proponía la ficha).
> - Alias de cuenta solo si el llamador lo conoce (panel); bloques/workflows no guardan el id crudo.
> - Modal en lugar de pestaña del panel.
>
> ### Fecha de cierre y versión
> 2026-12-08 · 0.5.33
