---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_LARGE_FILES"
nombre: "Archivos grandes de un repositorio"
familia: "Contenido y archivos"
tipo: "lectura"
estado: "parcial"
aliases:
  - "Archivos grandes de un repositorio"
---

# Archivos grandes de un repositorio

Tool `GITHUB_GET_LARGE_FILES` · Contenido y archivos.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de un recurso o permiso
- **Limitación**: El endpoint de archivos grandes no existe en la API REST actual: la tool apunta a una ruta retirada y devuelve 404. GitHub solo expone esa información a través de la API de Git (árboles y blobs) o de LFS.

## Pendiente

No se incluye bloque de ejemplo porque fallaría al abrirse. Se deja documentado el motivo y qué API lo sustituye, para no repetir la prueba cuando cambie.
