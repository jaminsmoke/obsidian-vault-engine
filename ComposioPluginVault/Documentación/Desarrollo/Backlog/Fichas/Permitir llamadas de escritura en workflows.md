---
estado: Por hacer
prioridad: Baja
area: Workflows
categoria: Seguridad
tipo: Mejora
esfuerzo: M
orden: 740
creado: 2026-12-10
depende_de:
  - "[[Rediseñar las familias de nodos]]"
  - "[[Agrupar la paleta de nodos por familia]]"
propuesta: P118
origen: Decisión del 2026-12-10; la escritura llega después de validar la llamada de lectura
cssclasses:
  - backlog
---

# Permitir llamadas de escritura en workflows

## Contexto / Problema

> [!info] Situación actual
> El nodo de llamada solo ofrece herramientas de lectura. El motor lo comprueba en `engine/controller.ts` con `isWorkflowReadTool`, aunque `allowWriteActions` esté activo. Templater es la única escritura que un workflow puede hacer, con su propio permiso.
>
> La decisión de P115 es empezar por lectura para asegurar el funcionamiento con menos riesgo. La escritura es el objetivo final, pero necesita su propia ficha.

## Por qué importa

> [!warning] Impacto
> - Sin escritura, un workflow no puede crear un issue, enviar un correo ni actualizar un registro.
> - Abrirla sin reglas puede ejecutar acciones destructivas al abrir una página o desde un evento personalizado.
> - La política del servidor (`tags.disable`) y el guardia del cliente deben seguir siendo dos barreras.

## Propuesta

> [!tip] Qué haremos
> Añadir destinos de escritura a la familia Llamada cuando `allowWriteActions` esté activo. Mantener la lectura como opción predeterminada y mostrar «escribe» en la tarjeta. La escritura solo se podrá lanzar con un evento manual, nunca con `page-open` ni con la apertura automática de una work page. Pedir confirmación explícita en la ejecución y registrar la llamada en el log.
>
> Antes de implementar, decidir:
> - Confirmación por ejecución, por workflow o por tool.
> - Qué pasa en modo seguro y en carpetas no confiables.
> - Cómo se prueba una tool de escritura sin tocar datos reales.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Con `allowWriteActions` desactivado, la paleta y el inspector solo ofrecen lectura y el motor sigue rechazando escrituras.
> - [ ] Con el ajuste activo, el selector muestra las tools de escritura con una marca visible y la tarjeta indica «escribe».
> - [ ] Una llamada de escritura exige un evento manual y una confirmación explícita; `page-open` la rechaza con un mensaje claro.
> - [ ] El modo seguro y la política de toolkits se aplican antes de la primera petición.
> - [ ] El log registra la tool y el origen sin guardar argumentos sensibles.
> - [ ] Hay pruebas con una tool simulada de escritura y `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Confirmar el flujo de permiso y confirmación con el usuario.
> - [ ] Ampliar el selector y el formulario para las tools de escritura.
> - [ ] Ajustar el guardia del motor y el evento que puede lanzarla.
> - [ ] Añadir la confirmación, el estado en la tarjeta y el registro.
> - [ ] Probar con una tool simulada y documentar el riesgo.

## Verificación

> [!success] Antes de cerrar
> - [ ] Lectura intacta con el ajuste desactivado.
> - [ ] Una escritura simulada pide confirmación y queda registrada.
> - [ ] Build, lint y tests en verde.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/engine/controller.ts`, `nodes/read-tools.ts`, `ui/node-picker.ts` y `ui/inspector/forms/tool.ts`.
> - `src/core/composio/execution/execution-policy.ts`.
> - [[Rediseñar las familias de nodos|P115]], [[Agrupar la paleta de nodos por familia|P116]] e [[Imponer límites de toolkits y escritura en el servidor|P1]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
