---
tags:
  - composio
  - bloques
---

# Acciones

Parte de [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]].

> [!summary] Varios botones en una fila
> Para paneles: agrupa acciones relacionadas y comparte el área de resultado.

```composio
type: actions
label: Acciones de GitHub
description: Consulta el perfil o abre un issue sin salir de la nota.
buttons:
  - label: Actualizar perfil
    tool: GITHUB_GET_THE_AUTHENTICATED_USER
    description: Consulta el perfil autenticado.
    result: inline
  - label: Crear issue
    tool: GITHUB_CREATE_AN_ISSUE
    description: Abre un issue en Freemings.
    confirm: true
    variant: danger
    result: notice
    successMessage: Issue creado.
    args:
      owner: jaminsmoke
      repo: Freemings
      title: "{{title}}"
      body: "{{selection}}"
```

## Campos del bloque

- `label`: título del bloque.
- `description`: texto opcional bajo el título.
- `buttons`: lista de botones con los mismos campos que [[Botones]].

## Campos de cada botón

Cada elemento de `buttons` tiene sus propios `tool`, `label`, `description`, `args`, `confirm`, `variant`, `result`, `successMessage`, `insert`, `insertFormat` e `id`. No hay `args` en el bloque: si quieres los mismos argumentos en varios botones, repítelos.

Todos comparten el mismo `<pre>` de resultado, con su botón **Copiar**, así que el último botón pulsado reemplaza lo que hubiera. Los botones de escritura siguen el permiso global y piden confirmación salvo `confirm: false`.

---

← [[Botones]] · [[Público/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques]] · [[Formularios]] →
