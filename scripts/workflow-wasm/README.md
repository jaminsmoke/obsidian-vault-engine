# Motor gráfico de workflows

Los archivos `.workflow` se abren en `WorkflowFileView`. La vista usa Dear ImGui e imgui-node-editor para el lienzo. Los nodos, las conexiones y la ejecución siguen el formato de Composio Tools y se guardan en el propio archivo.

El build habitual empaqueta `editor.wasm` y `editor.mjs` en `main.js`. Los dos artefactos generados están versionados para que los builds de CI y de release usen el mismo motor sin instalar un compilador C++.

## Regenerar el motor en Windows

En una carpeta local de dependencias, clona las versiones fijadas y activa Emscripten.

```powershell
git clone --depth 1 --branch 4.0.23 https://github.com/emscripten-core/emsdk.git emsdk
git clone --depth 1 --branch v1.91.9b https://github.com/ocornut/imgui.git imgui
git clone --depth 1 --branch v0.9.4 https://github.com/thedmd/imgui-node-editor.git imgui-node-editor
.\emsdk\emsdk.bat install 4.0.23
.\emsdk\emsdk.bat activate 4.0.23
```

Desde la raíz del proyecto, ejecuta `pwsh -NoProfile -File scripts/workflow-wasm/build.ps1 -Dependencies <carpeta>` y después `bun run build`. El script incorpora las licencias de las dos bibliotecas al artefacto JavaScript.
