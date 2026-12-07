---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_PUBLIC_KEY_FOR_SECRET_ENCRYPTION"
nombre: "Clave pública para cifrar secretos de Codespaces"
familia: "Codespaces"
tipo: "lectura"
bloque_recomendado:
  - fields
bloque_compatible:
  - fields
  - value
  - button
  - actions
  - form
bloque_incompatible:
  - list
  - table
  - chart
  - timeline
estado: "completado"
aliases:
  - "Clave pública para cifrar secretos de Codespaces"
---

# Clave pública para cifrar secretos de Codespaces

Tool `GITHUB_GET_PUBLIC_KEY_FOR_SECRET_ENCRYPTION` · lectura · Codespaces.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_PUBLIC_KEY_FOR_SECRET_ENCRYPTION`
- **Familia**: Codespaces
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con el `key_id` y la clave
- **Limitaciones**: La clave es pública y se usa con libsodium (`crypto_box_seal`) para cifrar el valor antes de crear o actualizar un secreto de Codespaces. El `key_id` real de `obsidian-composio-tools` es 3380189982652154440 y no sirve el de otro repositorio ni el de un entorno de despliegues.

Devuelve la clave pública del repositorio con la que se cifran los secretos de Codespaces.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_PUBLIC_KEY_FOR_SECRET_ENCRYPTION
label: Clave pública de secretos de Codespaces
refresh: manual
props:
  - path: key_id
    label: Id de la clave
  - path: key
    label: Clave
args:
  owner: jaminsmoke
  repo: obsidian-composio-tools
```
