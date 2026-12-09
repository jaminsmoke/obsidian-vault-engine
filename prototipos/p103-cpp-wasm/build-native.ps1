$ErrorActionPreference = 'Stop'
Push-Location $PSScriptRoot
try {
    $sdk = Join-Path $PSScriptRoot '.deps/emsdk'
    $compiler = Join-Path $sdk 'upstream/emscripten/em++.bat'
    if (!(Test-Path -LiteralPath $compiler)) { throw 'Instala y activa Emscripten 4.0.23 según el README.' }
    $env:EM_CONFIG = Join-Path $sdk '.emscripten'
    $imgui = '.deps/imgui'
    $editor = '.deps/imgui-node-editor'
    New-Item -ItemType Directory -Force '.generated' | Out-Null
    $sources = @(
        'native/editor.cpp', 'native/graph.cpp',
        "$imgui/imgui.cpp", "$imgui/imgui_draw.cpp", "$imgui/imgui_tables.cpp", "$imgui/imgui_widgets.cpp",
        "$imgui/backends/imgui_impl_opengl3.cpp",
        "$editor/crude_json.cpp", "$editor/imgui_canvas.cpp",
        "$editor/imgui_node_editor.cpp", "$editor/imgui_node_editor_api.cpp"
    )
    $options = @(
        '-std=c++17', '-O3', '-DNDEBUG', '-DIMGUI_IMPL_OPENGL_ES3',
        "-I$imgui", "-I$imgui/backends", "-I$editor",
        '--no-entry', '-sMODULARIZE=1', '-sEXPORT_ES6=1', '-sSINGLE_FILE=1', '-sENVIRONMENT=web',
        '-sALLOW_MEMORY_GROWTH=1', '-sMIN_WEBGL_VERSION=2', '-sMAX_WEBGL_VERSION=2',
        '-sEXPORTED_RUNTIME_METHODS=ccall', '-o', '.generated/editor.mjs'
    )
    & $compiler @sources @options
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
} finally {
    Pop-Location
}
