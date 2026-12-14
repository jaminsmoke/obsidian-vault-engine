# Lógica (pública) — automatización publicable

Workflows, workspaces/workpages y consultas que pueden publicarse con el repo.

| Carpeta | Qué contiene |
| --- | --- |
| `GitHub/` | Workspaces y paneles públicos relacionados con GitHub. |
| `Dataview/` | Consultas y cobertura de herramientas (Dataview). |
| `Templater/` | Plantillas Templater publicables (p. ej. actas de reunión). |
| `vault.json` | Protocolo de esta subbóveda (tipo `logica`, zona `public`). |

## Reglas

- Un workflow público solo puede actuar sobre el lado público (regla del Vault System); lo que toca Privado va a `ObsidianVaultEngine/Privado/Lógica/`.
- Los `.workflow` y workpages de ejemplo/pruebas, si se crean, se ubican en subcarpetas por tema, no sueltos en la raíz.
- Mapa vivo: al crear una carpeta de tema nueva, añadirla a la tabla en el mismo cambio.
