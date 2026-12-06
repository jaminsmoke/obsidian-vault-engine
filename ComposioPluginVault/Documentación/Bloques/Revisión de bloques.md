---
tags:
  - composio
  - bloques
---

# 🔎 Revisión de bloques

Parte de [[Bloques]].

> [!summary] Estado de la documentación
> Revisión contra `src/blocks/base.ts`, `values.ts`, `collections.ts`, `actions.ts` y `factory.ts` el 6 de diciembre de 2026. Los siete tipos y las variables están documentados; los ejemplos viven en las fichas de [[Herramientas]].

## Completado

- [[Valores]]: `args`, imagen/avatar con tamaño configurable, `plain` sin tarjeta, número con decimales, fecha, booleano, enlace con `hrefPath`, `list` con `item`, `json` y `map`.
- [[Inline]]: variante `composio:` en Live Preview y lectura.
- [[Campos]]: `args`, rutas anidadas, `template`, `relative` y un ejemplo de repositorio.
- [[Listas]]: `args`, ejemplo de issues filtrados, `path` opcional, límites y lista vacía.
- [[Tablas]]: `args`, `relative`, ejemplo de commits y tabla sin enlaces.
- [[Botones]]: `description`, lectura, inserción, `result: notice`, `variant: danger` y encadenado con `{{value:id}}`.
- [[Acciones]]: ejemplo mixto de lectura/escritura y campos propios de cada botón.
- [[Formularios]]: `label`, `description`, tipos de campo, `default`, `result`, `insert`, `id` y confirmación de escritura.
- [[Variables]]: alcance limitado a `args`, frontmatter, fecha, selección, variable desconocida y `value:id`.

## Pendiente por nota

### Refresco y caché

- Completado: modo por defecto (`open`), alcance de `refresh` en `value`, `fields`, `list` y `table`, ejemplos con `interval` + `ttl: 0` y `manual` + `ttl`, y caché en memoria separada de las cachés en disco.

### Ejemplos por herramienta

- Completado: el recetario genérico se eliminó; cada ficha de [[Herramientas]] es un ejemplo completo con su tool, los bloques compatibles y las limitaciones. `fields`, `table`, `form`, `insert`, `result: notice`, variables de nota y formatos `number`, `date`, `boolean`, `json` y `list` quedan cubiertos en GitHub.

## Tipos que faltan

- **Botón de copiar** en resultados de `button`, `form` y `actions`: no es un tipo, pero falta en la UI.
- **Gráfico** (`chart`: barras o línea) para arrays numéricos: esfuerzo medio; útil para estrellas, uso o cuotas.
- **Timeline** para actividad con fechas: esfuerzo medio; `list` con subtítulo ya cubre casi todo.
- **Pestañas/acordeón** para agrupar bloques: descartado por ahora; añade complejidad de estado.

## Prioridad sugerida

1. Botón de copiar en resultados.
2. Gráfico, solo si aparece un caso de uso claro.
