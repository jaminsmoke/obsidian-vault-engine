# Composio Tools para Obsidian

Plugin local que conecta Obsidian con [Composio](https://composio.dev) para listar y ejecutar herramientas de tus apps conectadas.

## Qué hace

- Crea una sesión de Composio con tu `user_id`.
- Lista las herramientas disponibles y genera un formulario a partir de su schema.
- Ejecuta la herramienta y muestra el resultado.
- Rellena campos de contenido con la nota abierta.
- Inserta el resultado en la nota actual.
- Pestaña **Conexiones**: lista las apps de la sesión, marca las conectadas y abre el Connect Link de cada una.
- Bloques `composio` dentro de las notas: `value`, `fields`, `list`, `table`, `form`, `button` y `actions`.

## Capturas

Panel lateral: catálogo de tools, búsqueda y formulario generado desde el schema.

![Panel de Composio](docs/images/panel.png)

Bloque `fields` en una nota: varios datos de una sola llamada.

![Bloque de nota](docs/images/bloque.png)

## Configuración

1. Abre **Ajustes → Composio Tools**.
2. Pega la **Project API key** del proyecto de Composio.
   - Está en Composio → Settings → Project Settings → API Keys.
3. Elige un **User ID**. Es un identificador tuyo dentro del proyecto (por ejemplo `jorgemd`), no un login.
4. Opcional: pega la **Organization API key** y pulsa **Descubrir** para elegir el proyecto de una lista. La org key no puede leer la project key completa; hay que pegarla aparte.
5. Opcional: limita los toolkits con una lista separada por comas (`gmail, github, slack`).
6. Pulsa **Probar conexión**.

## Uso

- Abre el panel con el icono de puzzle, el comando **Abrir panel de Composio** o el elemento **Composio** de la barra de estado.
- Busca una herramienta, rellena los campos y pulsa **Ejecutar**.
- **Usar nota actual** rellena los campos de contenido con la nota abierta.
- **Insertar resultado** pega el JSON en la nota.
- En **Conexiones**, pulsa **Conectar** en una app, autoriza en el navegador y el plugin espera a que la cuenta quede activa.
- **Conectar una app** (comando) hace lo mismo desde un diálogo si prefieres escribir el slug.

## Notas

- La API key se guarda **cifrada** en `data.json` con `safeStorage` de Electron (DPAPI en Windows). El valor cifrado no se puede descifrar desde otro usuario de Windows ni desde otra máquina; si mueves la bóveda, vuelve a pegar la key.
- En Ajustes, escribe la key y pulsa **Guardar**. El campo muestra «Guardada y cifrada» cuando ya hay una.
- El plugin es `isDesktopOnly` porque usa la API de Obsidian de escritorio.
- No usa el SDK de Composio: habla con la API REST v3.1 directamente.

## Licencia

MIT. Consulta [LICENSE](LICENSE).

Si quieres apoyar el desarrollo: [GitHub Sponsors](https://github.com/sponsors/jaminsmoke).

## Desarrollo

```bash
bun install
bun run build
```

Copia `main.js`, `manifest.json` y `styles.css` a
`<vault>/.obsidian/plugins/composio-tools/` y activa el plugin.

## Publicar una versión

1. Sube la versión en los tres ficheros de una vez:

```bash
bun run bump 0.4.0
```

2. Crea y sube el tag:

```bash
git tag 0.4.0
git push origin 0.4.0
```

El workflow **Release** comprueba que el tag coincide con el manifiesto, compila y adjunta `main.js`, `manifest.json` y `styles.css`. El workflow **CI** compila en cada push a `main` y en cada pull request.
