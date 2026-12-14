# Vault Engine Tools

Ejecuta las herramientas de tus apps conectadas a [Composio](https://composio.dev) sin salir de Obsidian: un panel de herramientas dentro de Ajustes para buscar y ejecutar tools, y bloques dentro de las notas para mostrar datos, tablas, listas y formularios.

Español · [English](ObsidianVaultEngine/README.md)

La documentación de uso y seguridad vive en [`ObsidianVaultEngine/Público/Documental/docs/`](ObsidianVaultEngine/Público/Documental/docs/README.md). La bóveda del proyecto (raíz del repo: `Público/` / `Privado/`) guarda notas internas; la raíz npm del plugin es `ObsidianVaultEngine/Público/Código/`.

## Requisitos

- Obsidian **1.15.1** o superior, en escritorio (guarda la API key en el SecretStorage, con `safeStorage` de Electron como respaldo).
- Una cuenta de [Composio](https://composio.dev) con al menos una app conectada y su **Project API key**.

## Instalación

**Desde la comunidad**: Ajustes → Plugins de la comunidad → Explorar → busca «Vault Engine Tools».

**Manual**:

1. Descarga `main.js`, `manifest.json` y `styles.css` del [último release](https://github.com/jaminsmoke/obsidian-vault-engine/releases/latest).
2. Cópialos a `<bóveda>/.obsidian/plugins/vault-engine/`.
3. Activa **Vault Engine Tools** en Ajustes → Plugins de la comunidad.

> Si venías de **Composio Tools** / el listing archivado (`composio-tools`): instala **Vault Engine Tools** (`vault-engine`). En el primer arranque copia tus ajustes si existen. Después desactiva o elimina el plugin antiguo.

## Capturas

Panel de Conexiones: todas las apps del proyecto, con búsqueda, pestañas **Todas / Conectadas** y Connect Link en cada una.

![Panel de Conexiones de Composio](ObsidianVaultEngine/Público/Documental/docs/images/panel/panel.png)

Ajustes: estado de la conexión, claves cifradas y controles de comportamiento. El texto identificativo está oculto en esta captura.

![Ajustes de Composio](ObsidianVaultEngine/Público/Documental/docs/images/getting-started/ajustes.png)

Bloque `fields` en una nota: varios datos de una sola llamada.

![Bloque de nota](ObsidianVaultEngine/Público/Documental/docs/images/blocks/bloque.png)

Workflow en Canvas: un evento, una llamada a herramienta y una salida publicada, conectados por líneas de ejecución y de datos.

![Workflow en Canvas](workflow.png)

Work page: ejecuta un workflow y muestra su salida nombrada, con un botón **Ejecutar workflow**.

![Work page](workpage.png)

## Qué hace

- Crea una sesión de Composio con tu `user_id`.
- Lista las herramientas disponibles y genera un formulario a partir de su schema.
- Ejecuta la herramienta y muestra el resultado; las acciones de escritura piden confirmación y se pueden desactivar en Ajustes.
- Rellena campos de contenido con la nota abierta.
- Inserta el resultado en la nota actual o al final de ella.
- Pestaña **Conexiones**: lista todas las apps del proyecto (con subpestañas **Todas** / **Conectadas** y búsqueda en el catálogo completo), marca las conectadas y abre el Connect Link de cada una.
- Guarda en disco el catálogo de apps y las herramientas comprimidas para abrir el panel sin esperar a la red; el tamaño y el borrado están en Ajustes.
- **Lógica**: workflows `.workflow` / work pages bajo `ObsidianVaultEngine/Público/Lógica/` o `ObsidianVaultEngine/Privado/Lógica/` (plano o carpetas libres; sin `workspace.json`). Ejemplo: `ObsidianVaultEngine/Público/Lógica/GitHub/Repositories List/`.

## Bloques de nota

Un bloque de código `composio` con YAML consulta una tool y pinta el resultado en la nota:

````markdown
```composio
type: fields
tool: GITHUB_GET_A_REPOSITORY
props:
  - path: full_name
    label: Repositorio
  - path: stargazers_count
    label: Estrellas
    format: number
args:
  owner: obsidianmd
  repo: obsidian-releases
```
````

Tipos disponibles: `value`, `fields`, `list`, `table`, `chart`, `timeline`, `form`, `button` y `actions`, más la variante en línea `composio:`. Consulta [`ObsidianVaultEngine/Público/Documental/docs/blocks/blocks.md`](blocks.md) para campos, formatos, variables y caché. Todos comparten caché por `tool + args`, TTL, refresco al abrir o por intervalo, variables (`{{title}}`, `{{content}}`, `{{selection}}`…), confirmación antes de escribir y el permiso global de escritura.

## Configuración

1. Abre **Ajustes → Vault Engine**.
2. Pega la **Project API key** del proyecto de Composio.
   - Está en Composio → Settings → Project Settings → API Keys.
3. Elige un **User ID**. Es un identificador tuyo dentro del proyecto (por ejemplo `mi-usuario`), no un login.
4. Opcional: limita los toolkits con una lista separada por comas (`gmail, github, slack`).
5. Pulsa **Probar conexión**.

## Uso

- Abre el panel en **Ajustes → Vault Engine → Integraciones → Composio → Herramientas**, o con el icono de puzzle, los comandos **Abrir ajustes** o **Abrir herramientas de Composio** o el elemento **Vault Engine** de la barra de estado.
- Busca una herramienta, rellena los campos y pulsa **Ejecutar**.
- **Usar nota actual** rellena los campos de contenido con la nota abierta.
- **Insertar resultado** pega el JSON en la nota.
- En **Conexiones**, pulsa **Conectar** en una app, autoriza en el navegador y el plugin espera a que la cuenta quede activa.
- Si tienes varias cuentas de una app, elige cuál usar antes de ejecutar. **Insertar bloque** guarda esa selección en la nota y usa el ejemplo de la ficha cuando está disponible.

## Privacidad y red

- El plugin habla únicamente con la API de Composio (`https://backend.composio.dev/api/v3.1`). No hay telemetría, analítica ni peticiones a otros servicios.
- La Project API key se guarda en el **SecretStorage** de Obsidian; `data.json` solo guarda el id del secreto. Si no hay SecretStorage, se usa el cifrado legado de Electron (`safeStorage`). En Linux, el backend `basic_text` se trata como cifrado débil y se avisa en Ajustes. La Organization API key ya no se usa ni se guarda.
- En Ajustes, vincula o pega la Project API key; el distintivo de almacén indica SecretStorage o el estado del cifrado legado.
- No usa el SDK de Composio: habla con la API REST v3.1 directamente.

## Licencia

MIT. Consulta [license](ObsidianVaultEngine/Público/Código/node_modules/ms/license.md).

Si quieres apoyar el desarrollo: [GitHub Sponsors](https://github.com/sponsors/jaminsmoke).

## Desarrollo

El paquete npm vive en `ObsidianVaultEngine/Público/Código/`. La raíz del repo guarda `README.md`, `LICENSE`, `SECURITY.md`, `CONTRIBUTING.md`, `icon.svg` y `scripts/`:

```bash
cd ObsidianVaultEngine/Público/Código
bun install
bun run build
bun test
bun run lint
```

O desde la raíz del repo: `bun run --cwd ObsidianVaultEngine/Público/Código <script>`.

Los tests viven junto al módulo que cubren (`ObsidianVaultEngine/Público/Código/src/**/*.test.ts`), no en una carpeta `test/` aparte. El build deja `main.js` y `styles.css` junto a `package.json`, con `manifest.json` y `versions.json`.

Copia `main.js`, `manifest.json`, `styles.css` y `versions.json` a
`<bóveda>/.obsidian/plugins/vault-engine/` y activa el plugin.

Activa una vez por clon el hook de pre-commit (lint, pruebas y build):

```bash
bun run --cwd ObsidianVaultEngine/Público/Código setup:hooks
```

## Publicar una versión

1. Sube la versión en los tres ficheros de una vez:

```bash
bun run --cwd ObsidianVaultEngine/Público/Código bump 0.4.0
```

2. Crea y sube el tag:

```bash
git tag 0.4.0
git push origin 0.4.0
```

El workflow **Release** comprueba que el tag coincide con el manifiesto y que `versions.json` incluye la versión, compila y adjunta `main.js`, `manifest.json`, `styles.css` y `versions.json`. El workflow **CI** compila en cada push a `main` y en cada pull request.
