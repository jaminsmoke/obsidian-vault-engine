# Público — zona pública del Project Vault

Mapa de la zona publicable. Su visibilidad sigue a git: sin repo queda oculta, con git local aparece en local y con remoto se publica (ver `project-vault.json` en la raíz).

| Carpeta | Qué contiene |
| --- | --- |
| `Código/` | Raíz del programa (npm). Plugin Obsidian: build, tests y `src/`. Ver su `README.md`. |
| `Documental/` | Manual público (`docs/`), página de inicio, paneles de trabajo y fichas de conexiones. Ver su `README.md`. |
| `Lógica/` | Workflows, workspaces/workpages y consultas Dataview/Templater publicables. Ver su `README.md`. |

## Reglas

- Nada privado vive aquí: si algo no puede publicarse, va a `Privado/`.
- Cada subcarpeta tiene su protocolo `vault.json` (tipo + zona); no renombrar tipos sin revisar el Vault System.
- Este archivo es solo el mapa: se actualiza en el mismo cambio en que se mueve algo entre carpetas.
