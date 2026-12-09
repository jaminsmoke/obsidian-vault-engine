# Workflows Editor · P103

Editor experimental de workflows para Composio Tools basado en Dear ImGui, imgui-node-editor y WASM. El lienzo de C++ dibuja los nodos y permite seleccionarlos, moverlos y conectar pines. La capa de Obsidian guarda documentos .workflow y usa el mismo parser y ejecutor que el plugin.

## Construir y ejecutar un workflow

1. Pulsa **Nuevo** y añade un evento y los nodos que necesites. También puedes abrir un archivo de la bóveda o el ejemplo de GitHub.
2. Arrastra de una salida a una entrada o usa **Conectar por nombre**. Los pines triangulares indican ejecución y los círculos ámbar permiten vincular un parámetro numérico del evento a una condición de su rama. Las líneas azules muestran las listas que transporta la ejecución.
3. Selecciona un nodo y aplica sus cambios desde **Configuración YAML**. El editor valida la configuración, los ciclos, la dirección y los tipos de puerto. Puedes eliminar nodos y conexiones y deshacer o rehacer cambios.
4. Guarda con un nombre .workflow y vuelve a abrirlo desde **Workflows**. El guardado conserva las tarjetas, los datos ajenos al editor y las posiciones. Si otro editor cambió el archivo desde la apertura, se pide abrir la versión actual.
5. Con **Simular ejecución**, elige un evento y consulta la traza y el resultado. La acción de listado de GitHub usa dos repositorios ficticios. Los nodos de integraciones externas y los workflows llamados se pueden configurar y guardar. Su ejecución requiere el entorno de Composio Tools.

## Compilar en Windows

Instala las dependencias del repositorio con `bun install --frozen-lockfile`. Desde esta carpeta, descarga las versiones del compilador y las bibliotecas usadas para la prueba.

```powershell
npm ci
New-Item -ItemType Directory -Force .deps
git clone --depth 1 --branch 4.0.23 https://github.com/emscripten-core/emsdk.git .deps/emsdk
git clone --depth 1 --branch v1.91.9b https://github.com/ocornut/imgui.git .deps/imgui
git clone --depth 1 --branch v0.9.4 https://github.com/thedmd/imgui-node-editor.git .deps/imgui-node-editor
.deps/emsdk/emsdk.bat install 4.0.23
.deps/emsdk/emsdk.bat activate 4.0.23
pwsh -NoProfile -File build-native.ps1
bun run build.mjs
```

El WASM se empaqueta en `dist/main.js` junto con los avisos de licencia. Copia `dist/main.js`, `dist/manifest.json` y `dist/styles.css` en la carpeta `.obsidian/plugins/composio-workflow-wasm-lab` de una bóveda de pruebas. Activa Workflows Editor y usa el icono de workflows o los comandos **Crear workflow en el editor** y **Editar el workflow activo**.

Para la vista web, ejecuta `node serve.mjs` y abre `http://127.0.0.1:8793/`. Los archivos se guardan en el almacenamiento local del navegador. Con el servidor levantado, `node verify.mjs` verifica la creación, los enlaces incompatibles, la configuración, el historial y la reapertura. Puedes indicar otro Chrome con `BROWSER_PATH`.

P103 sigue en curso hasta completar la comparación de rendimiento dentro de Obsidian y decidir cómo integrar el editor con las conexiones reales del plugin.
