# src — mapa del código fuente

Entrada: `main.ts` (punto de entrada del plugin Obsidian). El resto se reparte en capas; este README es solo el mapa, no el inventario de archivos.

| Carpeta | Rol |
| --- | --- |
| `core/` | Bloques compartidos sin dependencia de producto: `data/` (guards, JSON, rutas), `i18n/`, `runtime/`, `security/`. |
| `modules/` | Capacidades del producto. Mapa en `modules/README.md`. |
| `host/` | Lógica extraída del punto de entrada: registro de comandos/vistas y cableado con la app. |
| `integrations/` | Adaptadores externos: `obsidian/` (Iconic y similares) y `others/` (Composio). |
| `ui/` | Vistas y ajustes: `settings/` (páginas por secciones), modales, estilos y onboarding. |
| `styles.css` | Hoja agregada que importa los estilos por dominio. |

## Reglas de reparto

- `core/` no conoce el producto: nada de Vault System, workflows ni Composio ahí dentro.
- Un módulo (`modules/…`) no debería importar de otro módulo salvo a través de su `index.ts` público.
- Lo que toca Obsidian directamente (menús, explorador, modales) va en `host/` o en el propio módulo; el modelo puro y testeable, fuera de `host/`.
- Al mover una carpeta: actualizar este mapa y el del módulo afectado en el mismo cambio.

Ver también `CONTRIBUTING.md` en la raíz del repo (layout general) y la nota interna «Vault System» en `Privado/Documental/`.
