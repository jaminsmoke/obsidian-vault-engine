# scripts — scripts sueltos de la raíz

Scripts de mantenimiento del repo que no pertenecen al paquete npm (`Público/Código/scripts/` es otra cosa).

| Ruta | Qué es |
| --- | --- |
| `workflow-wasm/` | Motor WASM de workflows. Tiene su propio `README.md`. |
| `release-notes.ts` | Generación de notas de release. |
| `oauth-connect-probe.mjs` | Sonda/prototipo de conexión OAuth. |

## Reglas

- Si un script lo necesita el build del plugin, va a `Público/Código/scripts/`, no aquí.
- Mapa vivo: al añadir un script que se quede, listarlo aquí en el mismo cambio.
