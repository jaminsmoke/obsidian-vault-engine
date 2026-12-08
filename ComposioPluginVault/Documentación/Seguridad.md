---
tags:
  - composio
  - seguridad
---

# 🔐 Seguridad

## API key

El cifrado y qué ocurre al mover la bóveda están en la sección [Privacy and network del README](https://github.com/jaminsmoke/obsidian-composio-tools#privacy-and-network). Las API keys viven en el **SecretStorage** de Obsidian; `data.json` solo guarda el nombre del secreto (`projectApiKeySecretId` / `orgApiKeySecretId`), nunca la clave en claro. Si venía de una versión anterior con `projectApiKeyEncrypted`, el plugin la migra al arrancar y borra el campo cifrado.

### Clave acotada (recomendada)

No hace falta una Project API key con acceso total. Crea una [scoped project API key](https://docs.composio.dev/reference/authenticating-to-composio/project-api-key-permissions) con solo estos permisos (los que usa el plugin):

- **Session management** — lectura y escritura (crear sesión, listar toolkits de la sesión, Connect Link)
- **Session tool execution** — solo escritura (ejecutar tools)
- **Connected accounts** — solo lectura (listar cuentas)
- **Tools** — solo lectura (catálogo)

Los permisos se eligen al crear la clave y no se pueden editar después. Si falta alguno, Composio responde 403 y Ajustes intenta nombrar el área. Opcional: restringe la clave a IPs concretas en el panel de Composio si tu red es fija. El plugin no rechaza las claves totales: solo recomienda acotarlas.

## data.json

- Ruta: `<vault>/.obsidian/plugins/composio-tools/data.json`.
- `data.json` y las cachés están ignorados por el `.gitignore` del repo.
- Si publicas la bóveda, no subas `data.json`.

## URL base de la API

- Solo se aceptan direcciones `https://`, sin usuario, contraseña, consulta ni fragmento.
- Si el host no es `composio.dev` ni un subdominio suyo, Ajustes pide confirmación con el host a la vista antes de guardarla. Úsalo solo con un proxy o una instancia propia de confianza.
- Si `data.json` trae una URL base no válida, el plugin no envía ninguna petición con la clave y la tarjeta de estado lo indica.
- Los enlaces de conexión solo se abren si son `https://` de `composio.dev`; si no, se muestra el motivo y no se abre nada.

## Acciones de escritura

- Los bloques `value` solo usarán tools de lectura.
- Los botones de escritura pedirán confirmación.
- El permiso global de escritura estará desactivado por defecto.
- Con el permiso desactivado, la sesión de ejecución de Composio bloquea las tools con `createHint`, `updateHint` o `destructiveHint`: la barrera no depende solo de la interfaz.
- «Toolkits permitidos» limita la sesión de ejecución en el servidor; la pestaña Conexiones sigue usando una sesión sin límites para listar todas las apps.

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
