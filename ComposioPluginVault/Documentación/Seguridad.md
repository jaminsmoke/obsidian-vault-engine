---
tags:
  - composio
  - seguridad
---

# 🔐 Seguridad

## API key

El cifrado y qué ocurre al mover la bóveda están en la sección [Privacy and network del README](https://github.com/jaminsmoke/obsidian-composio-tools#privacy-and-network). Aquí solo: `data.json` guarda `projectApiKeyEncrypted` y la key no se escribe en notas ni se pasa por el chat.

## data.json

- Ruta: `<vault>/.obsidian/plugins/composio-tools/data.json`.
- `data.json` y las cachés están ignorados por el `.gitignore` del repo.
- Si publicas la bóveda, no subas `data.json`.

## Acciones de escritura

- Los bloques `value` solo usarán tools de lectura.
- Los botones de escritura pedirán confirmación.
- El permiso global de escritura estará desactivado por defecto.

## MCP y certificado

- Local REST API escucha en `27124` (HTTPS) y en `27123` (HTTP local); en esta bóveda ambos están activos.
- Su CA (`Obsidian Local REST API CA`, restringida a `localhost` y `127.0.0.1`) está en el almacén de confianza del usuario de Windows.
- El token del MCP viaja en `Authorization: Bearer`; no lo escribas en notas ni lo subas a un repo.
- Si rotas la API key, actualízala también en `~/.config/opencode/opencode.json`.

## Rotación

Si la key se filtra:

1. Composio → Project Settings → API Keys → rota o crea otra.
2. Pega la nueva en Ajustes → **Guardar**.
3. La anterior deja de funcionar.
