---
tags:
  - composio
  - seguridad
---

# 🔐 Seguridad

## API key

El cifrado y qué ocurre al mover la bóveda están en la sección [Privacy and network del README](https://github.com/jaminsmoke/obsidian-composio-tools#privacy-and-network). La **Project API key** vive en el **SecretStorage** de Obsidian; `data.json` solo guarda el nombre del secreto (`projectApiKeySecretId`), nunca la clave en claro. Si venía de una versión anterior con `projectApiKeyEncrypted`, el plugin la migra al arrancar y borra el campo cifrado.

La **Organization API key** se eliminó en 0.5.12: no aportaba más que una etiqueta de proyecto y su alcance es mayor que el de la clave de proyecto. Al actualizar se borran `orgApiKeyEncrypted` / `orgApiKeySecretId` de `data.json` y el secreto asociado.

### Cifrado legado en Linux

Si SecretStorage no está disponible y Electron usa `safeStorage` con backend `basic_text`, el cifrado es débil (contraseña fija). Ajustes muestra el distintivo «Cifrado débil» y explica el riesgo; no bloquea el guardado. Con SecretStorage activo, ese backend solo afecta al camino de respaldo.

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
- `confirm: false` en un bloque de escritura se ignora salvo que actives «Permitir confirm: false en notas» en Ajustes.

## Modo seguro de bloques

- Con **Modo seguro** activo, los bloques `composio` y el código inline fuera de las **carpetas de confianza** no llaman a Composio hasta pulsar «Cargar».
- Las carpetas de confianza solo se configuran en Ajustes (rutas desde la raíz del vault); el YAML de una nota no puede ampliarlas.
- Las instalaciones nuevas activan el modo seguro; al actualizar un vault existente se deja desactivado para no romper paneles actuales.
- Con el modo seguro, `format: image` no carga hosts externos hasta permitirlos en Ajustes o desde el marcador del bloque.
- Los paneles `composio-workflow` siguen siendo solo manuales (botón Ejecutar).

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
