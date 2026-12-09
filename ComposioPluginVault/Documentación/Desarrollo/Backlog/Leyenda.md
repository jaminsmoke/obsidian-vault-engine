---
cssclasses:
  - backlog
---

# Leyenda del backlog

Guía rápida de los colores, emojis y callouts que usan las fichas. Los valores del frontmatter son siempre texto plano; los emojis solo aparecen en las vistas de [[Backlog.base|Backlog]], que los calcula con fórmulas (`formula.*_chip`).

> [!info] Cómo usarlo
> - Cada feature es una ficha en `Fichas/`, creada a partir de [[Feature template|la plantilla]].
> - Se filtra, agrupa y ordena por los valores planos (`estado`, `prioridad`, ...). Las columnas de chips son solo visuales.
> - Para mover una tarjeta de columna basta con arrastrarla en el Kanban: cambia `estado`.

## Categoría UX/UI

Usa `categoria: UX/UI` para fallos y mejoras de presentación, interacción, navegación o accesibilidad. Conserva el `area` de la ficha para identificar la pantalla o el módulo afectado. La vista **UX/UI** de [[Backlog.base|Backlog]] reúne estas fichas y las ordena por prioridad.

## Chips de las vistas

| Campo | Valor | Chip |
| --- | --- | --- |
| Estado | Por hacer | ⏳ Por hacer |
| Estado | En curso | 🚧 En curso |
| Estado | Bloqueado | ⛔ Bloqueado |
| Estado | Hecho | ✅ Hecho |
| Prioridad | Alta | 🔴 Alta |
| Prioridad | Media | 🟠 Media |
| Prioridad | Baja | 🟢 Baja |
| Esfuerzo | S | ⚡ S |
| Esfuerzo | M | 🔨 M |
| Esfuerzo | L | 🏗️ L |
| Tipo | Mejora | ✨ Mejora |
| Tipo | Bug | 🐞 Bug |
| Tipo | Seguridad | 🛡️ Seguridad |
| Tipo | Investigación | 🔬 Investigación |
| Tipo | Deuda técnica | 🧱 Deuda técnica |
| Área | Seguridad | 🔐 Seguridad |
| Área | Ajustes | ⚙️ Ajustes |
| Área | Workflows | 🔀 Workflows |
| Área | Bloques | 🧩 Bloques |
| Área | Panel | 🖥️ Panel |
| Área | Desarrollo | 🛠️ Desarrollo |
| Área | Documentación | 📚 Documentación |

## Callouts de cada sección

Cada sección de la ficha usa siempre el mismo tipo de callout y color.

| Sección | Callout | Color |
| --- | --- | --- |
| Contexto / Problema | `[!info]` Situación actual | azul |
| Por qué importa | `[!warning]` Impacto | naranja |
| Propuesta | `[!tip]` Qué haremos | cian |
| Criterios de aceptación | `[!todo]` Hecho cuando… | morado |
| Plan / Tareas | `[!abstract]` Pasos | amarillo |
| Verificación | `[!success]` Antes de cerrar | verde |
| Documentación / Enlaces | `[!note]` Enlaces | gris |
| Implementación | `[!example]-` Rellenar al terminar (plegado) | rosa |

> [!tip] Reglas
> - Los checkboxes van dentro del callout, con `> - [ ] `.
> - "Implementación" se deja vacía y plegada hasta que la feature esté hecha.
> - Los colores de los callouts y del panel de propiedades salen del fragmento CSS `backlog.css`. Hay que activarlo en Ajustes > Apariencia > Fragmentos CSS; sin él, los callouts siguen funcionando con los colores del tema.
