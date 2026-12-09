# P103 · Editor de workflows en C++/WebAssembly

Prueba local de Dear ImGui con imgui-node-editor. C++ dibuja el grafo y recibe los cambios de cámara y posición. La integración con Obsidian, el formato .workflow y la ejecución del piloto utilizan el código del plugin. La herramienta de GitHub devuelve dos repositorios ficticios.

## Compilar en Windows

Instala las dependencias del repositorio con `bun install --frozen-lockfile`. Desde esta carpeta, descarga las versiones usadas para esta prueba.

```powershell
New-Item -ItemType Directory -Force .deps
git clone --depth 1 --branch 4.0.23 https://github.com/emscripten-core/emsdk.git .deps/emsdk
git clone --depth 1 --branch v1.91.9b https://github.com/ocornut/imgui.git .deps/imgui
git clone --depth 1 --branch v0.9.4 https://github.com/thedmd/imgui-node-editor.git .deps/imgui-node-editor
.deps/emsdk/emsdk.bat install 4.0.23
.deps/emsdk/emsdk.bat activate 4.0.23
pwsh -NoProfile -File build-native.ps1
bun run build.mjs
```

El WASM se incluye dentro de `dist/main.js`, junto con los avisos de licencia de ambas bibliotecas. Para abrir una vista en Obsidian, instala `dist/main.js`, `dist/manifest.json` y `dist/styles.css` en la carpeta `.obsidian/plugins/composio-workflow-wasm-lab` de una bóveda de pruebas. Activa «P103 · Editor C++/WASM» y ejecuta su comando «Abrir editor de workflows».

También puedes ejecutar `node serve.mjs` y abrir `http://127.0.0.1:8793/`. La vista web guarda la copia en el almacenamiento local del navegador. La vista de Obsidian guarda una copia `P103 - Repositorios sin actividad.workflow` en la bóveda de pruebas.

## Alcance actual

Arrastrar nodos, mover y encuadrar el grafo, hacer zoom, ajustar los días de inactividad en la simulación y guardar posiciones en una copia que conserva el documento. La simulación resalta las transiciones que emite el ejecutor. La edición de conexiones, deshacer y la comparación de rendimiento corresponden a la siguiente fase de P103.
