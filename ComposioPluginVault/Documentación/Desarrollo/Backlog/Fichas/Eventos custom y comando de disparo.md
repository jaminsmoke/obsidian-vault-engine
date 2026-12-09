---
estado: Por hacer
prioridad: Media
area: Workflows
tipo: Mejora
esfuerzo: M
orden: 535
creado: 2026-12-09
depende_de:
  - "[[Familia event y evento manual]]"
  - "[[Autoría y migración de eventos]]"
propuesta: P75
origen: P71; los workflows solo se pueden lanzar con un botón
cssclasses:
  - backlog
---

# Eventos custom y comando de disparo

## Contexto / Problema

> [!info] Situación actual
> No existe un nombre de evento ni una API/comando para lanzar un workflow desde otro flujo, QuickAdd, Advanced URI u otro plugin. Todo pasa por el botón de la tarjeta o la work page.

## Por qué importa

> [!warning]
> - Los eventos custom convierten un workflow en una acción reutilizable.
> - QuickAdd y otros automatizadores necesitan un punto de entrada estable.
> - Sin nombre único, dos workflows podrían colisionar sin avisar.

## Propuesta

> [!tip] Qué haremos
> - Evento `event: custom` con `name` estable (minúsculas, números, puntos/guiones).
> - Registro en `workflows/events/registry.ts`: escanea `.workflow` de Workspaces, indexa `name` → workflow/evento y falla si hay duplicados.
> - Comando **Lanzar evento Composio**:
>   - Picker de eventos custom.
>   - Modal de parámetros a partir de `inputs` (text/number/boolean) o `with` si no hay inputs.
> - API pública en el plugin:
>   ```ts
>   triggerEvent(name: string, params?: Record<string, unknown>): Promise<void>
>   ```
>   y evento de workspace `composio:event` para integraciones.
> - El resultado queda en el snapshot normal; opcionalmente devolver la promesa con las salidas.
> - No duplicar nombres; no permitir eventos custom sin `workflow`.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [ ] Un workflow declara `event: custom` + `name`.
> - [ ] El comando lista eventos y ejecuta con parámetros.
> - [ ] La API `triggerEvent` ejecuta el mismo camino.
> - [ ] Nombres duplicados dan error claro.
> - [ ] Un evento custom sin `workflow` no entra en el registro.
> - [ ] Hay tests de registro, parámetros y ejecución.
> - [ ] `docs/workflows.md` documenta el comando y la API.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.

## Plan / Tareas

> [!abstract] Pasos
> - [ ] Añadir `event: custom` y validar `name`.
> - [ ] Crear el registro y su escaneo.
> - [ ] Añadir comando, picker y modal de parámetros.
> - [ ] Exponer `triggerEvent` y el evento de workspace.
> - [ ] Tests y documentación.
> - [ ] Prueba real con QuickAdd o Advanced URI.

## Verificación

> [!success] Antes de cerrar
> - [ ] El comando ejecuta el workflow y muestra su salida.
> - [ ] QuickAdd/Advanced URI pueden invocarlo.
> - [ ] Build, lint y tests en verde.
> - [ ] Release 0.6.2 publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Backlog/Fichas/Revisar eventos y triggers de workflows|P71]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Familia event y evento manual|P72]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Autoría y migración de eventos|P73]].
> - [[Documentación/Desarrollo/Workflows en Canvas|Workflows en Canvas]].

## Implementación

> [!example]- Rellenar al terminar
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
