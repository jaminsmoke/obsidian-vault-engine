---
tags:
  - composio
  - bloques
---

# Listas

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

> [!summary] Un array con plantilla por elemento
> Lista repositorios, issues, correos o cualquier array que devuelva una tool.

```composio
type: list
tool: GITHUB_LIST_REPOSITORIES_FOR_THE_AUTHENTICATED_USER
path: repositories
label: Repositorios
item: "{{full_name}}"
subtitle: "{{description}}"
link: "{{html_url}}"
limit: 10
refresh: manual
```

## Campos

- `path`: ruta al array dentro de `result.data`; si la respuesta ya es un array, se puede omitir.
- `item`: plantilla del título de cada elemento; sin `item` se usa el valor tal cual.
- `subtitle`: plantilla de la segunda línea.
- `link`: plantilla de la URL de cada elemento.
- `limit`: máximo de elementos; por defecto 50, hasta 200.
- `empty`: texto si la lista viene vacía; por defecto «Sin resultados.».
- `pages`: número máximo de páginas a acumular; `1` desactiva la paginación y el límite es 20.
- `pageParam`: nombre del argumento de página; por defecto `page`.
- `args`: argumentos de la tool; las cadenas resuelven variables.

Solo admite tools de lectura. Comparte caché y refresco con `value`; `refresh`, `ttl` e `id` funcionan igual que en [[Valores]].

## Con argumentos

Los `args` permiten filtrar sin escribir varios bloques: aquí se piden solo issues abiertos del repositorio.

```composio
type: list
tool: GITHUB_LIST_REPOSITORY_ISSUES
path: issues
label: Issues abiertos
item: "#{{number}} {{title}}"
subtitle: "{{user.login}} · {{state}}"
link: "{{html_url}}"
limit: 5
empty: Sin issues abiertos.
refresh: manual
args:
  owner: jaminsmoke
  repo: Freemings
  state: open
  per_page: 5
```

## Con paginación

Si la tool pagina, `pages` acumula varias páginas en una sola lista. Debes poner el mismo `per_page` que usa la tool; se detiene en la primera página incompleta y muestra cuántas páginas usó.

```composio
type: list
tool: GITHUB_LIST_REPOSITORY_TAGS
path: tags
label: Tags del repositorio
item: "{{name}}"
pages: 10
empty: Sin tags.
refresh: manual
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
  per_page: 100
```

Cada página se cachea por `tool + args`; si falla una página posterior se conservan los elementos ya cargados. Los controles manuales de página están disponibles solo en [[Tablas]].

> [!tip] Cuándo usarlo
> Para arrays con título, subtítulo y enlace. Si solo necesitas los nombres, `value` con `format: list` es más corto; si necesitas columnas, usa [[Tablas]]; para ver los números de un vistazo, [[Gráficos]].

---

← [[Campos]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Tablas]] →
