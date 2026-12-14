# Documental (público) — manual y paneles

Lo que se puede leer fuera de este repo junto al resto del lado público del Project Vault.

| Ruta | Qué es |
| --- | --- |
| `docs/` | Manual público por secciones (primeros pasos, bloques, workflows, panel, seguridad). Tiene su propio `README.md`. |
| `Paneles/` | Notas-panel de trabajo (bloques `view` / workflows embebidos). |
| `Conexiones/` | Fichas por app conectada (GitHub, Gmail, Google Drive…). |
| `Inicio.md` | Portada del vault: estado, accesos y mapa rápido. |
| `vault.json` | Protocolo de esta subbóveda (tipo `documental`, zona `public`). |

## Reglas

- Lo público va a `docs/`; la documentación interna (arquitectura, backlog, decisiones) va a `ObsidianVaultEngine/Privado/Documental/`.
- Las imágenes del manual viven en `docs/images/`; no enlazar capturas desde fuera de `docs/` sin moverlas ahí.
- Mapa vivo: al mover una carpeta, actualizar esta tabla en el mismo cambio.
