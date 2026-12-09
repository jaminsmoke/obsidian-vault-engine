---
estado: Hecho
prioridad: Media
area: Panel
tipo: Bug
esfuerzo: M
orden: 565
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Limpieza de duplicaciones en src]]"
propuesta: P81
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Aislar la caché del catálogo cuando cambia la conexión

## Contexto / Problema

> [!info] Situación actual
> `refreshTools` y `refreshToolsSilently` asignan y persisten la respuesta tras `await` sin validar la configuración de partida. En Obsidian, un refresco simulado iniciado en A guardó `TOOL_A` bajo B al resolver tarde. `host/catalog-cache.ts:27` calcula en ese momento la huella con los ajustes actuales. La carga de toolkits ya comprueba parte de ese contexto en `main.ts:378`.

## Por qué importa

> [!warning] Impacto
> El panel o los selectores pueden mostrar y conservar herramientas de la conexión o filtro anterior. Los refrescos manuales y silenciosos pueden competir por el mismo catálogo.

## Propuesta

> [!tip] Qué haremos
> Unificar el refresco del catálogo en `host/` y definir identidad e invalidación por recurso, incluyendo configuración efectiva y filtro. Reutilizar la lógica de persistencia que ya existe en `host/catalog-cache.ts` y reducir `main.ts` a composición y registro.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Una respuesta de A completada tras cambiar a B nunca llega a la memoria ni a disco como parte de B.
> - [x] Los refrescos manual y silencioso de la misma configuración comparten el trabajo cuando procede. Forzar refresco conserva el comportamiento visible.
> - [x] El test controla también un cambio de URL, clave o filtro mientras hay paginación pendiente.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Mover la coordinación de cargas y notificaciones a un módulo de catálogo en `host/`.
> - [x] Añadir tests de respuestas desordenadas y de invalidación durante una carga.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/main.ts:299,325,378`, `src/host/catalog-cache.ts:27` y `src/core/composio/client.ts:335`.

## Implementación

> [!example]- Implementación en 0.6.7
> La carga de catálogo se coordina en host y descarta respuestas obsoletas antes de publicar. Las huellas incluyen conexión y filtro efectivo. Obsidian simuló dos cargas bajo A y una bajo B, con una única escritura de B. 668 pruebas, build y lint en verde.
