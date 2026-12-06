---
tags:
  - composio
  - github-tool
slug: "GITHUB_GET_ORGANIZATION_PUBLIC_KEY"
nombre: "Get organization public key for Codespaces secrets"
familia: "Organizaciones"
tipo: "lectura"
estado: "parcial"
---

# Get organization public key for Codespaces secrets

Tool `GITHUB_GET_ORGANIZATION_PUBLIC_KEY` · lectura · Organizaciones.

Parte de [[GitHub]].

## Ficha

- **Estado**: parcial, pendiente de una organización con permisos
- **Limitación**: Requiere ser org admin o tener el permiso fine-grained de Actions secrets/variables; `github` devolvió 403. La cuenta no administra una organización donde probarlo.

## Pendiente

La tool existe y el formulario puede construirse con sus argumentos, pero no hay una respuesta reproducible con las credenciales actuales. Se deja sin bloque de ejemplo para no publicar una ficha que falle al abrirse.
