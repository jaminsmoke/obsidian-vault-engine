---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_GITHUB_META_INFORMATION"
nombre: "Metadatos e IPs de GitHub"
familia: "API y utilidades"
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
  - "Metadatos e IPs de GitHub"
---

# Metadatos e IPs de GitHub

Tool `GITHUB_GET_GITHUB_META_INFORMATION` · lectura · API y utilidades.

Parte de [[GitHub]].

## Ficha

- **Tools**: `GITHUB_GET_GITHUB_META_INFORMATION`
- **Familia**: API y utilidades
- **Bloques compatibles**: `fields`, `value`, `button`, `actions`, `form`
- **Recomendado**: `fields` con los datos de la respuesta
- **Limitaciones**: Incluye los rangos de IP por servicio (`actions`, `api`, `pages`…) y las huellas de las claves SSH de GitHub.

Los ejemplos de abajo usan los [[Bloques]] documentados en `Documentación/Desarrollo/Bloques/`; aquí solo cambia la tool y sus argumentos.

```composio
type: fields
tool: GITHUB_GET_GITHUB_META_INFORMATION
label: Metadatos e IPs de GitHub
refresh: manual
props:
  - path: verifiable_password_authentication
    label: "Verifica contraseña"
  - path: ssh_key_fingerprints.SHA256_RSA
    label: "Huella RSA"
  - path: ssh_key_fingerprints.SHA256_ECDSA
    label: "Huella ECDSA"
  - path: ssh_key_fingerprints.SHA256_ED25519
    label: "Huella Ed25519"
```
