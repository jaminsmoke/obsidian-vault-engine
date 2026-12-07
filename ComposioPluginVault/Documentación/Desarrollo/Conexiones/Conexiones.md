---
tags:
  - composio
  - herramientas
---
# 🔌 Conexiones

> [!summary] Apps conectadas y sus tools
> Cada ficha es un ejemplo completo con una tool real y los [[Bloques]] que la usan. No hay un recetario genérico: el ejemplo vive en su ficha.

## Conexiones

- [[GitHub]] — usuario, repositorios, revisión, acciones y actividad.
- [[Catálogo.base|Catálogo de GitHub]] — cobertura de las 1.332 tools.
- [[Gmail]] — correo, hilos, borradores, etiquetas, filtros y ajustes.
- [[Catálogo.base|Catálogo de Gmail]] — las 63 tools, 53 verificadas.
- [[Notion]] — páginas, bloques, bases de datos, vistas, comentarios y archivos.
- [[Catálogo.base|Catálogo de Notion]] — las 62 tools, 61 verificadas.
- [[Google Docs]] — documentos, texto, tablas, imágenes, encabezados y archivos de Drive.
- [[Catálogo.base|Catálogo de Google Docs]] — las 48 tools, todas verificadas.
- [[Google Sheets]] — libro, hojas, valores, dimensiones, formato, gráficos y datos.
- [[Catálogo.base|Catálogo de Google Sheets]] — las 58 tools, 57 verificadas.
- [[Google Calendar]] — eventos, calendarios, disponibilidad, ACL, ajustes y recursos.
- [[Catálogo.base|Catálogo de Google Calendar]] — las 50 tools, 46 verificadas.
- [[Google Drive]] — archivos, carpetas, permisos, comentarios, revisiones, cambios y unidades.
- [[Catálogo.base|Catálogo de Google Drive]] — las 105 tools, 86 verificadas.
- [[Google Tasks]] — listas y tareas.
- [[Catálogo.base|Catálogo de Google Tasks]] — las 18 tools, todas verificadas.
- [[Google Slides]] — presentaciones, diapositivas y miniaturas.
- [[Catálogo.base|Catálogo de Google Slides]] — las 8 tools, todas verificadas.
- [[Google Meet]] — espacios, miembros y artefactos de reunión.
- [[Catálogo.base|Catálogo de Google Meet]] — las 25 tools, 6 verificadas.

## Cómo se organiza

- Una carpeta por conexión: `Documentación/Desarrollo/Conexiones/<App>/`.
- Dentro, `Catálogo/` se organiza por familias: una carpeta por familia y una nota por tool.
- `<App>.md` es el índice de familias y enlaza sus fichas.
- Cada ficha es un ejemplo completo: YAML `composio` listo para copiar, no solo la referencia de la tool.
- Cada conexión copia su `Catálogo.base` como plantilla y cambia el filtro de su carpeta.
- Los estados se gestionan en la vista `Progreso` (Kanban); no hay generador.

## Qué lleva cada ficha

1. **Ficha**: tool, familia, bloques compatibles, recomendado y limitaciones.
2. **Ejemplo**: uno o varios bloques reales con esa tool.
3. La implementación de cada bloque vive en [[Bloques]]; aquí solo cambia la tool y sus `args`.

## Reglas de uso

- `value`, `fields`, `list` y `table`: solo tools de lectura.
- `button`, `actions` y `form`: lectura y escritura.
- Escritura: permiso global en Ajustes y confirmación con los argumentos; `variant: danger` para lo destructivo.
- Un objeto → `value` o `fields`; un array → `list` o `table`; una mutación → `button`, `form` o `actions`.
- [[Inline]]: solo lecturas simples, sin `refresh` ni `ttl`. Los argumentos van con `args.*` (`args.owner=...`); si no caben en una frase, usa el bloque normal.
- `list` y `table` fallan si la respuesta no contiene un array en `path`.

## Añadir una conexión

1. Crea `Documentación/Desarrollo/Conexiones/<App>/<App>.md` como índice de familias.
2. Dentro de `Catálogo/`, crea una carpeta por familia y una ficha por tool, con ejemplo completo.
3. Enlázala desde esta página.
