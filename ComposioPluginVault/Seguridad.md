---
tags:
  - composio
  - seguridad
---

# 🔐 Seguridad

## API key

- Se guarda cifrada con `safeStorage` de Electron (DPAPI en Windows).
- En `data.json` solo queda `projectApiKeyEncrypted`.
- No se puede descifrar desde otro usuario de Windows ni otra máquina.
- Si mueves la bóveda, vuelve a pegar la key.
- La key no se escribe en las notas ni se pasa por el chat.

## data.json

- Ruta: `<vault>/.obsidian/plugins/composio-tools/data.json`.
- En la bóveda de Freemings está ignorado por `.gitignore`.
- Si publicas la bóveda, no subas `data.json`.

## Acciones de escritura

- Los bloques `value` solo usarán tools de lectura.
- Los botones de escritura pedirán confirmación.
- El permiso global de escritura estará desactivado por defecto.

## MCP y certificado

- El plugin Local REST API escucha solo en `27124` (HTTPS); el puerto HTTP `27123` está desactivado.
- Su CA (`Obsidian Local REST API CA`, restringida a `localhost` y `127.0.0.1`) está en el almacén de confianza del usuario de Windows.
- El token del MCP viaja en `Authorization: Bearer`; no lo escribas en notas ni lo subas a un repo.
- Si rotas la API key, actualízala también en `~/.config/opencode/opencode.json`.

## Rotación

Si la key se filtra:

1. Composio → Project Settings → API Keys → rota o crea otra.
2. Pega la nueva en Ajustes → **Guardar**.
3. La anterior deja de funcionar.
