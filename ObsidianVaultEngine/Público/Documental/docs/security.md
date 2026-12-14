---
tags:
  - composio
  - seguridad
---

# 🔐 Seguridad

## API key

El cifrado y qué ocurre al mover la bóveda están en la sección [Privacy and network del README](https://github.com/jaminsmoke/obsidian-vault-engine#privacy-and-network). La **Project API key** vive en el **SecretStorage** de Obsidian; `data.json` solo guarda el nombre del secreto (`projectApiKeySecretId`), nunca la clave en claro. Si venía de una versión anterior con `projectApiKeyEncrypted`, el plugin la migra al arrancar y borra el campo cifrado.

La **Organization API key** se eliminó en 0.5.12: no aportaba más que una etiqueta de proyecto y su alcance es mayor que el de la clave de proyecto. Al actualizar se borran `orgApiKeyEncrypted` / `orgApiKeySecretId` de `data.json` y el secreto asociado.

### Cifrado de SecretStorage

Obsidian cifra los secretos en el **proceso principal** con `safeStorage` de Electron (DPAPI en Windows, Keychain en macOS, keyring en Linux). El plugin no puede llamar a `safeStorage.isEncryptionAvailable()` si `@electron/remote` no está expuesto al renderer, que es lo habitual en Obsidian de escritorio reciente: Electron retiró `remote` y Obsidian no lo habilita para plugins. Eso no significa que el sistema deje de cifrar.

- En **Windows y macOS**, si el módulo no está, Estado trata el almacén como cifrado por el sistema y no muestra el ámbar «Cifrado no confirmado».
- Si el módulo responde y `isEncryptionAvailable()` es **falso**, o en Linux el backend es `basic_text`, el aviso ámbar de «sin cifrar» se mantiene.
- Si en Linux el módulo no está y no se puede leer el backend, el estado es **no comprobable desde el plugin** (distinto del ámbar): no afirma que haya cifrado ni que falte.

### Cifrado legado en Linux

Si SecretStorage no está disponible y Electron usa `safeStorage` con backend `basic_text`, el cifrado es débil (contraseña fija). Ajustes muestra el distintivo «Cifrado débil» y explica el riesgo; no bloquea el guardado. Con SecretStorage activo, ese backend solo afecta al camino de respaldo.

### Clave acotada (recomendada)

No hace falta una Project API key con acceso total. Crea una [scoped project API key](https://docs.composio.dev/reference/authenticating-to-composio/project-api-key-permissions) con solo estos permisos (los que usa el plugin):

- **Session management** — lectura y escritura (crear sesión, listar toolkits de la sesión, Connect Link)
- **Session tool execution** — solo escritura (ejecutar tools)
- **Connected accounts** — solo lectura (listar cuentas)
- **Tools** — solo lectura (catálogo)

Los permisos se eligen al crear la clave y no se pueden editar después. Si falta alguno, Composio responde 403 y Ajustes intenta nombrar el área. Opcional: restringe la clave a IPs concretas en el panel de Composio si tu red es fija. El plugin no rechaza las claves totales: solo recomienda acotarlas.

Una clave de **solo lectura** (Tools y Connected accounts, sin Session management) también se acepta: al guardarla se valida solo con una lectura y el alcance inferido (solo lectura, gestión de sesión o ejecución) se muestra en Conexión y Estado; con ese alcance, ejecutar herramientas o conectar cuentas se bloquea con un mensaje claro en vez de un «Invalid API key». El catálogo de apps (`listToolkits`) va por la sesión, así que una clave de solo lectura no lo abre: el aviso lo dice así y no promete explorarlo. La lista de herramientas (`/tools`) y las cuentas sí se pueden consultar. Para ejecutar hace falta además **Session tool execution** en escritura.

La sonda degrada la clave a solo lectura **solo ante un HTTP 403** de sesión o de ejecución. Un fallo de red, un 429 o un 5xx deja el alcance **sin determinar**: no se guarda como degradación, Conexión y Estado lo indican y ofrecen reintentar sin pedir otra clave. Un 401 o un 403 al leer herramientas sigue rechazando la clave, porque sin esa lectura no sirve ni como solo lectura.

## data.json

- Ruta: `<vault>/.obsidian/plugins/vault-engine/data.json`.
- `data.json` y las cachés están ignorados por el `.gitignore` del repo.
- Si publicas la bóveda, no subas `data.json`.

## Zona privada y Git

Al inicializar un Project Vault, el plugin añade al `.gitignore` de la raíz una exclusión del directorio privado si no reconoce una equivalente. Conserva las reglas existentes. En un Project Vault con Git ya inicializado, ofrece añadirla mediante una acción explícita. Los nombres de zona se toman del protocolo.

**Esto no protege archivos que Git ya sigue.** Revisa el índice y el contenido de los commits antes de publicar; `.gitignore` no elimina archivos del índice ni del historial. Revisa también la configuración y las reglas de Git de tu repositorio. El plugin no modifica archivos ya versionados ni el historial.

## Ajustes de Obsidian (higiene del explorador)

Al detectar un Project Vault, Vault Engine puede ajustar `.obsidian/app.json` de la bóveda: añade filtros de ruido (`node_modules`, `.git`, …) a `userIgnoreFilters` y activa `showUnsupportedFiles` («Detectar todas las extensiones de archivo»). **No lo hace sin permiso.**

La primera vez que hay cambios pendientes pregunta con tres opciones: **Aplicar**, **Ahora no** (vuelve a preguntar en otra sesión) y **No volver a preguntar**. La decisión se guarda en `data.json` como `projectVaultHygieneConsent` (`ask`, `granted` o `denied`) y se puede cambiar en Ajustes → General → **Bóvedas** → **Ajustes de Obsidian**.

El informe de inicialización indica qué se añadió, si ya estaba o si no se tocó por falta de permiso. Para revertirlo, desactiva «Detectar todas las extensiones de archivo» y quita los filtros añadidos en Obsidian → Archivos y enlaces; el plugin no vuelve a escribirlos mientras la decisión sea **No aplicar**.

## Organizar documentos del Project Vault

El comando **Organizar documentos del Project Vault**, también accesible tras inicializarlo, propone documentos visibles de la raíz. Con **Incluir subcarpetas** recorre también las carpetas y conserva su ruta bajo Documental; sin esa opción solo mira la raíz. Acepta `.md`, `.txt`, `.pdf`, `.docx`, `.csv`, `.xlsx` e imágenes `.png`, `.jpg`, `.jpeg` y `.webp`. Nunca propone código, archivos ocultos, `node_modules` ni las zonas ya organizadas. Revisa la selección y los destinos antes de confirmar: por defecto van a Documental privado, pero elegir un destino público puede hacerlos publicables. El explorador debe detectar las extensiones para que Obsidian indexe los archivos.

El último lote guarda rutas y huellas en `documentMoveJournal` dentro del `data.json` local del plugin. «Deshacer último lote» comprueba que los documentos no hayan cambiado y que los destinos originales sigan libres; si un archivo ya volvió a su sitio lo da por deshecho y sigue, y si hay un conflicto se detiene conservando esa entrada para poder recuperarla. Un lote nuevo sustituye el diario anterior, pero antes pide confirmación con el número de archivos que dejarán de poder deshacerse. La operación usa la API de Obsidian para actualizar enlaces, sujeto a la configuración de actualización de enlaces de Obsidian. No actualiza referencias externas ni imports.

Si un error interrumpe un movimiento, el diario puede conservar una entrada pendiente y bloquear nuevos lotes y el deshacer automático. Antes de intervenir, haz una copia de seguridad, revisa ambos caminos del archivo y el diario, y recupera los archivos manualmente; solo después de comprobar el resultado retira el diario pendiente de `data.json` con Obsidian cerrado. La herramienta no sustituye una copia de seguridad.

## Zona privada y Git

El panel de control del Project Vault incluye una sección **Salud** que comprueba, sin cambiar nada hasta que pulses su acción:

- que `.gitignore` excluye la carpeta de la zona privada (`/Privado/`);
- el estado de la higiene de `.obsidian/app.json` (filtros de ruido y detección de extensiones), con el consentimiento de siempre;
- que están todos los protocolos y carpetas del esqueleto;
- los iconos de subbóveda cuando Iconic está habilitado y con consentimiento.

Añadir la exclusión no deja de seguir archivos que Git ya versionaba: revísalos antes de publicar. La tabla de problemas de contención explica cada código y, en `zone_mismatch`, ofrece corregir el campo `zone` del `vault.json` sin mover ninguna carpeta; los demás códigos solo abren el protocolo y explican el arreglo.

## Comprobación antes de publicar

CI y el workflow de release revisan los archivos versionados de la revisión con Gitleaks y ocultan los valores detectados en el log. La comprobación también bloquea los `data.json` de plugins y las filas generadas en `_datos/` si se añaden a Git. Si un ejemplo genera un falso positivo, ajusta el ejemplo o documenta una excepción limitada a ese caso.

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

## Integraciones opcionales

- **Editing Toolbar** es una dependencia de interfaz: Composio añade un submenú a su configuración (`menuCommands` y variantes). No lee notas ni ejecuta comandos por su cuenta; el submenú solo lanza comandos de Composio.
- **Dataview** solo lee la bóveda: una consulta puede ver cualquier nota que el plugin pueda indexar. Se activa con opt-in y sus errores se quedan en el nodo o campo que la usa.
- **Templater** crea notas a partir de plantillas del usuario. Las plantillas pueden ejecutar JavaScript y comandos del sistema: revísalas antes de usarlas y no las descargues de fuentes no confiables.
- El plugin solo llama a la plantilla indicada en el nodo; nunca usa el contenido de una tool como plantilla.
- Los valores que se sustituyen en la plantilla escapan `<%` para que una respuesta no se ejecute como código de Templater.
- Ninguna integración se instala ni se habilita en silencio: primero hay consentimiento explícito.

## Modo seguro de bloques

- Con **Modo seguro** activo, los bloques `composio` (lectura y también `button`, `actions` y `form`) y el código inline fuera de las **carpetas de confianza** no llaman a Composio hasta pulsar «Cargar». En los bloques de acción esto incluye resolver la herramienta: hasta entonces no hay ninguna petición autenticada.
- Las carpetas de confianza solo se configuran en Ajustes (rutas desde la raíz del vault); el YAML de una nota no puede ampliarlas.
- Las instalaciones nuevas activan el modo seguro; al actualizar un vault existente se deja desactivado para no romper paneles actuales.
- Con el modo seguro, `format: image` no carga hosts externos hasta permitirlos en Ajustes o desde el marcador del bloque.
- Los paneles `composio-workflow` de notas normales usan el botón **Ejecutar**. `page-open` se activa en una work page abierta y, con Modo seguro, exige que la página y todos los workflows alcanzados estén en carpetas de confianza.
- `page-open` puede publicar las filas de una Base del paquete. Templater requiere pulsar **Ejecutar**, incluso a través de un nodo `call`.

## Registro de ejecuciones

En memoria (no en disco): cada `execute` de Composio anota tool, origen (panel, bloque, inline, workflow), alias de cuenta si se conoce y hora. Los nodos locales de un workflow (Dataview y Templater) también se anotan, con su tipo y estado ok/error. No guarda argumentos, consultas ni resultados. Comando *Ver el registro de ejecuciones* o el botón en Ajustes; «Copiar» omite rutas de notas. Se vacía al cambiar de cuenta o de clave, y al cerrar Obsidian.

## Rotación

Si la key se filtra:

1. Composio → Project Settings → API Keys → rota o crea otra.
2. Pega la nueva en Ajustes → **Guardar**.
3. La anterior deja de funcionar.
