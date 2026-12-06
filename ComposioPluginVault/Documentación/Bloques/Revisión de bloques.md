---
tags:
  - composio
  - bloques
---

# 🔎 Revisión de bloques

Parte de [[Bloques]].

> [!summary] Estado de la documentación
> Revisión contra `src/blocks/base.ts`, `values.ts`, `collections.ts`, `actions.ts` y `factory.ts` el 6 de diciembre de 2026. Los ocho tipos y las variables están documentados; los ejemplos viven en las fichas de [[Herramientas]].

## Completado

- [[Valores]]: `args`, imagen/avatar con tamaño configurable, `plain` sin tarjeta, número con decimales, fecha, booleano, enlace con `hrefPath`, `list` con `item`, `json` y `map`.
- [[Inline]]: variante `composio:` en Live Preview y lectura, con argumentos `args.*` (`args.owner=...`, booleanos y números inferidos).
- [[Campos]]: `args`, rutas anidadas, `template`, `relative` y un ejemplo de repositorio.
- [[Listas]]: `args`, ejemplo de issues filtrados, `path` opcional, límites y lista vacía.
- [[Gráficos]]: `chart` en barras y línea, `labelPath`/`valuePath`, `item` como etiqueta y elementos no numéricos ignorados.
- [[Tablas]]: `args`, `relative`, ejemplo de commits y tabla sin enlaces.
- [[Botones]]: `description`, lectura, inserción, `result: notice`, `variant: danger` y encadenado con `{{value:id}}`.
- [[Acciones]]: ejemplo mixto de lectura/escritura y campos propios de cada botón.
- [[Formularios]]: `label`, `description`, tipos de campo, `default`, `result`, `insert`, `id` y confirmación de escritura.
- [[Variables]]: alcance limitado a `args`, frontmatter, fecha, selección, variable desconocida y `value:id`.
- [[Botones]], [[Acciones]] y [[Formularios]]: botón de copiar en el resultado y `result: notice` sin pintar en línea.

## Pendiente por nota

### Refresco y caché

- Completado: modo por defecto (`open`), alcance de `refresh` en `value`, `fields`, `list` y `table`, ejemplos con `interval` + `ttl: 0` y `manual` + `ttl`, y caché en memoria separada de las cachés en disco.

### Ejemplos por herramienta

- Completado: el recetario genérico se eliminó; cada ficha de [[Herramientas]] es un ejemplo completo con su tool, los bloques compatibles y las limitaciones. `fields`, `table`, `form`, `insert`, `result: notice`, variables de nota y formatos `number`, `date`, `boolean`, `json` y `list` quedan cubiertos en GitHub.

## Tipos que faltan

- **Timeline** para actividad con fechas: esfuerzo medio; `list` con subtítulo ya cubre casi todo. Solo si aparece un caso de uso claro.
- **Pestañas/acordeón** para agrupar bloques: descartado por ahora; añade complejidad de estado.

## Prioridad sugerida

1. Nada pendiente de implementar: la prioridad anterior (argumentos inline) ya está en completado.

## Formato de esta revisión

- Esta nota es la fuente de verdad: buscable, enlazable y versionable en git.
- `Revisión de bloques.canvas` es el tablero visual del mismo estado, para ver completado, candidatos, descartados y limitaciones de un vistazo.
- No se usa una Base (`.base`): exigiría propiedades en cada nota y es una tabla; para un roadmap, la lista en markdown más el canvas es más clara.
