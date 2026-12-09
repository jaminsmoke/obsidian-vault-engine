---
estado: Hecho
prioridad: Alta
area: Seguridad
tipo: Seguridad
esfuerzo: M
orden: 545
creado: 2026-12-09
cerrado: 2026-12-09
depende_de:
  - "[[Evento page-open en work pages]]"
  - "[[Modo seguro para bloques en notas no confiables]]"
propuesta: P77
origen: Revisión técnica de la versión 0.6.2
cssclasses:
  - backlog
---

# Aplicar el modo seguro a la apertura de workflows

## Contexto / Problema

> [!info] Situación actual
> `main.ts:127` monta `WorkflowCard` en cualquier nota Markdown. `ui/card/card.ts:46,73` activa `page-open` al resolver el destino, sin exigir una work page ni consultar `isTrustedNotePath`. `engine/controller.ts:234` también habilita Templater en esa ejecución. La autorización global de Templater no distingue entre un clic y una apertura automática.

## Por qué importa

> [!warning] Impacto
> Abrir una nota fuera de las carpetas de confianza puede iniciar lecturas con las conexiones del usuario. Con Templater habilitado, un paso alcanzable también puede crear notas o ejecutar una plantilla. La guía de seguridad aún describe estos paneles como manuales.

## Propuesta

> [!tip] Qué haremos
> Pasar un contexto de disparo explícito al motor. Restringir `page-open` a instancias de work page autorizadas y aplicar la política de confianza existente. Definir qué efectos locales se pueden ejecutar automáticamente y aplicar esa decisión también a los workflows llamados.

## Criterios de aceptación

> [!todo] Hecho cuando…
> - [x] Una nota Markdown ordinaria y una work page no confiable con modo seguro activo no autoejecutan el workflow. El botón manual sigue disponible.
> - [x] Una work page autorizada ejecuta lecturas una vez por apertura. Una ruta automática que llega a Templater pasa por un permiso explícito antes del primer efecto, también a través de `call`.
> - [x] Las guías de workflows y seguridad recogen cuándo se ejecutan lecturas, publicaciones de Base y plantillas.

## Plan / Tareas

> [!abstract] Pasos
> - [x] Propagar el origen real del disparo y reutilizar `core/security/policy/safe-mode.ts`.
> - [x] Probar la política con adaptadores simulados y comprobar una work page en Obsidian.

## Verificación

> [!success] Antes de cerrar
> - [x] Pruebas y comprobaciones del cambio registradas.

## Documentación / Enlaces

> [!note] Enlaces
> - `src/modules/workspaces/workflows/ui/card/card.ts:59` y `engine/controller.ts:204`.
> - `docs/security.md`, apartados «Integraciones opcionales» y «Modo seguro de bloques».

## Implementación

> [!example]- Implementación en 0.6.3
> Distingue la apertura real de una work page del render de una nota. El modo seguro comprueba la página y los workflows llamados. Templater requiere un disparo explícito; se mantiene la publicación gestionada de Bases.
>
> Verificado con 659 pruebas, build y lint. En Obsidian 0.6.3 se simuló la apertura autorizada y denegada, y una llamada anidada a Templater con disparo automático y manual.
