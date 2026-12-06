---
tags:
  - composio
  - bloques
---

# 🔎 Revisión de bloques

Parte de [[Bloques]].

> [!summary] Estado de la documentación
> Revisión contra `src/blocks/renderer.ts` el 6 de diciembre de 2026. Los siete tipos y las variables están documentados con ejemplos; quedan Refresco y Ejemplos.

## Completado

- [[Valores]]: `args`, imagen/avatar con tamaño configurable, `plain` sin tarjeta, variante inline `composio:` en Live Preview y lectura, número con decimales, fecha, booleano, enlace con `hrefPath`, `list` con `item`, `json` y `map`.
- [[Campos]]: `args`, rutas anidadas, `template`, `relative` y un ejemplo de repositorio.
- [[Listas]]: `args`, ejemplo de issues filtrados, `path` opcional, límites y lista vacía.
- [[Tablas]]: `args`, `relative`, ejemplo de commits y tabla sin enlaces.
- [[Botones]]: `description`, lectura, inserción, `result: notice`, `variant: danger` y encadenado con `{{value:id}}`.
- [[Acciones]]: ejemplo mixto de lectura/escritura y campos propios de cada botón.
- [[Formularios]]: `label`, `description`, tipos de campo, `default`, `result`, `insert`, `id` y confirmación de escritura.
- [[Variables]]: alcance limitado a `args`, frontmatter, fecha, selección, variable desconocida y `value:id`.

## Pendiente por nota

### Refresco y caché

- Falta el modo por defecto (`open`) y que `refresh` solo afecta a `value`, `fields`, `list` y `table`.
- Faltan ejemplos combinando `refresh: interval` con `ttl: 0` y con `refresh: manual`.
- Aclarar que la caché de bloques es en memoria, separada de las cachés en disco del catálogo y las tools.

### Ejemplos

- Faltan ejemplos de `fields`, `table`, `form`, `insert`, `result: notice` y variables de nota.
- Faltan formatos de `value`: `number`, `date`, `boolean`, `json` y `list`.
- El aviso de estado de escritura conviene actualizarlo cuando cambie el permiso por defecto.

## Tipos que faltan

- **Botón de copiar** en resultados de `button`, `form` y `actions`: no es un tipo, pero falta en la UI.
- **Gráfico** (`chart`: barras o línea) para arrays numéricos: esfuerzo medio; útil para estrellas, uso o cuotas.
- **Timeline** para actividad con fechas: esfuerzo medio; `list` con subtítulo ya cubre casi todo.
- **Pestañas/acordeón** para agrupar bloques: descartado por ahora; añade complejidad de estado.

## Prioridad sugerida

1. Completar [[Refresco y caché]] y [[Ejemplos]].
2. Botón de copiar en resultados.
3. Gráfico, solo si aparece un caso de uso claro.
