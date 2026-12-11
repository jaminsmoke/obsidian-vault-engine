---
tags:
  - composio
  - obsidian
  - plugin
---

# Vault Engine Tools

> [!summary] Motor de workflows sobre tu bóveda
> Plugin local que usa la API v3.1 de Composio para listar y ejecutar tools, con la API key cifrada. Esta bóveda es su documentación viva y su banco de pruebas.

`composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=avatar_url format=image width=40 height=40` **`composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=name`** · @`composio: tool=GITHUB_GET_THE_AUTHENTICATED_USER path=login`

Repo en desarrollo: **`jaminsmoke/obsidian-vault-engine`**. Project Vault en la raíz: programa/npm en `Público/Código/`, manual en `Público/Documental/docs/`, lógica en `Público/Lógica/`. Pruebas: `bun test --cwd Público/Código`.

## Repositorio

```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
label: obsidian-vault-engine
refresh: open
ttl: 300
props:
  - path: full_name
    label: Repositorio
    format: link
    hrefPath: html_url
  - path: description
    label: Descripción
  - path: stargazers_count
    label: Estrellas
    format: number
    decimals: 0
  - path: forks_count
    label: Forks
    format: number
    decimals: 0
  - path: open_issues_count
    label: Issues abiertos
    format: number
    decimals: 0
  - path: default_branch
    label: Rama por defecto
  - path: pushed_at
    label: Último push
    format: relative
  - path: visibility
    label: Visibilidad
args:
  owner: jaminsmoke
  repo: obsidian-vault-engine
```

## Últimos commits

```composio
type: timeline
tool: GITHUB_LIST_COMMITS
path: commits
label: Actividad del repositorio
item: "{{commit.message}}"
format: line
subtitle: "{{author.login}}"
datePath: commit.author.date
link: "{{html_url}}"
limit: 5
empty: Sin commits.
refresh: open
ttl: 120
args:
  owner: jaminsmoke
  repo: obsidian-vault-engine
  per_page: 5
```

## Releases

```composio
type: table
tool: GITHUB_LIST_RELEASES
path: details
label: Versiones publicadas
link: "{{html_url}}"
limit: 5
empty: Sin releases.
refresh: open
ttl: 300
columns:
  - label: Etiqueta
    path: tag_name
    link: true
  - label: Nombre
    path: name
  - label: Publicada
    path: published_at
    format: relative
args:
  owner: jaminsmoke
  repo: obsidian-vault-engine
  per_page: 5
```

## Qué hace el plugin

- Panel de herramientas en **Ajustes → Integraciones → Composio → Herramientas**, con tools agrupadas por app, lectura/escritura y función.
- Pestaña **Conexiones** con estado de cada app y Connect Link.
- Caché en disco del catálogo y de las tools para abrir sin esperar a la red.
- Búsqueda y formulario generado desde el schema.
- Nueve tipos de bloque para pintar datos de tools dentro de las notas.
- Escritura protegida por permiso global y confirmación.
- API key en el **SecretStorage** de Obsidian; si falta, se usa el cifrado legado de Electron (`safeStorage`).

## Paneles y workspaces

- [[Issues de GitHub]] — ver y crear issues del repositorio.
- [[Público/Lógica/GitHub/Repositories List/Repositories List.workpage|Repositories List]] — ejemplo canónico: listar repos (workflow + work page).
- [[Público/Documental/Paneles/Repositorios sin actividad|Panel legado `view`]] — solo referencia del bloque; el flujo con umbral está en `Público/Código/src/modules/workflows/__fixtures__/workflows/`.

## Documentación

- [[Público/Documental/docs/README|Manual público]] — uso, bloques, seguridad y community (`docs/`).
- [[Privado/Documental/Documentación/Documentación|Documentación interna]] — índice local (Marcos, desarrollo, stubs).
- [[Privado/Documental/Documentación/Desarrollo/Marcos/Marcos|Bloques (Marcos)]] — tipos de bloque, variables y caché.
- [[Conexiones]] — apps conectadas y sus fichas de tools.
- [[GitHub]] — fichas de GitHub.
- [[Público/Documental/Conexiones/GitHub/Catálogo.base|Catálogo de tools de GitHub]] — cobertura de las 1.332 tools.
- [[Escritura]] — estado y roadmap de las tools de escritura.
- [[Privado/Documental/Documentación/Panel y uso|Panel y uso]] — stub → manual público.
- [[Privado/Documental/Documentación/Desarrollo|Desarrollo]] — arquitectura y publicación.
- [[Privado/Documental/Documentación/Desarrollo/Arquitectura/Arquitectura|Arquitectura]] — capas y política de tests (local bajo `Privado/`).
- [[Privado/Documental/Documentación/Seguridad|Seguridad]] — stub → `docs/security.md`.
- [[Agents]] — cómo trabajan los agentes con la bóveda.
