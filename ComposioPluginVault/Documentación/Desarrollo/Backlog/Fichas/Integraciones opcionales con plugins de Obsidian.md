---
estado: En curso
prioridad: Media
area: Desarrollo
tipo: Mejora
esfuerzo: L
orden: 420
creado: 2026-12-09
depende_de: []
propuesta: P52
origen: Dataview y Templater aportarían base para consultas y creación de notas; falta consentimiento y detección
cssclasses:
  - backlog
---

# Integraciones opcionales con plugins de Obsidian

## Contexto / Problema

> [!info] Situación actual
> Composio Tools funciona solo: no detecta ni usa otros plugins. Hay dos que encajan con cosas que hoy quedan a medias:
>
> - **Dataview** (`dataview`): consultas sobre notas y tablas. Permitiría alimentar workflows con datos de la bóveda y renderizar resultados sin reinventar consultas.
> - **Templater** (`templater-obsidian`): crear notas desde plantillas. Permitiría guardar resultados de un workflow en una nota con el formato del usuario.
>
> Hoy no hay detección, consentimiento ni adaptadores. Tampoco se puede instalar un plugin desde otro: Obsidian no tiene API pública para instalar/habilitar complementos.

## Por qué importa

> [!warning] Impacto
> - El usuario tiene que descubrir por su cuenta que Dataview/Templater mejoran el flujo.
> - Sin detección, cualquier integración futura fallaría en tiempo de ejecución en vez de avisar al usuario.
> - Sin consentimiento explícito, usar datos de la bóveda o plantillas de terceros sería opaco.
> - El plugin debe seguir funcionando igual sin estos complementos: son opcionales, no dependencias duras.

## Frontera técnica

> [!warning] Lo que no se puede hacer
> - **No hay API pública para instalar ni habilitar plugins.** `app.plugins` es interno y no está tipado; se puede leer con defensas, nunca escribir.
> - No se descarga ni se empaqueta código de terceros.
> - No se fuerza la instalación. El usuario decide en el navegador de Complementos.
>
> Lo que sí se puede hacer:
> - Detectar si el plugin está habilitado leyendo `app.plugins` con un cast defensivo y `try/catch`.
> - Abrir su ficha con `obsidian://show-plugin?id=<id>` para que el usuario pulse Instalar/Habilitar.
> - Volver a comprobar el estado y recordar la decisión.

## Propuesta

> [!tip] Fases
>
> **Fase 1 — consentimiento y detección (esta ficha)**
> - Nuevo modal `RecommendedPluginsModal` tras el onboarding o desde Ajustes.
> - Filas para Dataview y Templater con estado (`habilitado` / `no habilitado`), para qué sirve y qué datos tocaría.
> - Botón «Abrir en Complementos» (deep link) y «Ahora no».
> - Ajustes: `pluginsPrompted`, `pluginsSkipped: string[]` e `integrations: Record<string, boolean>` (opt-in explícito).
> - Comando «Revisar integraciones» y botón «Volver a comprobar».
> - Sin adaptadores todavía: solo detectar, pedir permiso y recordar.
>
> **Fase 2 — Dataview**
> - Adaptador en `src/integrations/dataview.ts`: acceder a `app.plugins.plugins.dataview.api` solo si el usuario dio opt-in.
> - Primer uso: nodo de workflow `dataview` que ejecuta una consulta DQL y entrega filas; o frame `type: dataview` para pintar una consulta. Se decide en su ficha.
> - Sin Dataview: error claro en el nodo, no en todo el plugin.
>
> **Fase 3 — Templater**
> - Adaptador `src/integrations/templater.ts`.
> - Uso: acción «Guardar resultado en nota con plantilla» en la salida de un workflow o panel.
> - Sin Templater: se mantiene la creación de nota simple actual.

## Criterios de aceptación (fase 1)

> [!todo] Hecho cuando…
> - [ ] El modal detecta Dataview/Templater sin romper si `app.plugins` no está disponible.
> - [ ] Cada integración explica qué hace y qué datos leería.
> - [ ] «Abrir en Complementos» usa `obsidian://show-plugin?id=...`.
> - [ ] «Ahora no» se recuerda y no vuelve a aparecer solo.
> - [ ] Ajustes permite activar/desactivar la integración y re comprobar.
> - [ ] Sin plugins, Composio Tools funciona exactamente igual.
> - [ ] `bun test`, `bun run build` y `bun run lint` pasan.
> - [ ] Sin instalación silenciosa ni descarga de terceros.

## Plan / Tareas (fase 1)

> [!abstract] Pasos
> - [ ] Revisar el onboarding actual y decidir si el modal va después o como paso 5.
> - [ ] Añadir ajustes de consentimiento e integraciones.
> - [ ] Implementar detección defensiva y deep link.
> - [ ] Crear el modal y el comando de revisión.
> - [ ] Añadir i18n `es`/`en`.
> - [ ] Tests de detección/decisiones sin Obsidian.
> - [ ] Verificar y documentar.

## Verificación

> [!success] Antes de cerrar
> - [ ] En una bóveda sin Dataview/Templater no hay errores ni avisos repetidos.
> - [ ] Con el plugin habilitado, el estado se refresca.
> - [ ] «Ahora no» no se repite al reiniciar.
> - [ ] Build y lint en verde.
> - [ ] Release publicada.

## Documentación / Enlaces

> [!note] Enlaces
> - [[Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]].
> - [[Documentación/Desarrollo/Backlog/Fichas/Asistente de primera vez y tarjeta de seguridad|P8]] — onboarding actual.
> - [[Documentación/Desarrollo/Backlog/Fichas/Política del catálogo de tools en el vault|P37]] — independencia de datos.

## Implementación

> [!example]- Implementación
> <!-- Rellenar al terminar. Dejar vacío mientras esté pendiente. -->
