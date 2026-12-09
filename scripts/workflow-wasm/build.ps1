param(
    [Parameter(Mandatory)]
    [string]$Dependencies
)

$ErrorActionPreference = 'Stop'
$deps = (Resolve-Path -LiteralPath $Dependencies).Path
$repo = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '../..')).Path
$binding = Join-Path $repo 'src/modules/workspaces/workflows/editor/wasm'
$sdk = Join-Path $deps 'emsdk'
$compiler = Join-Path $sdk 'upstream/emscripten/em++.bat'
if (!(Test-Path -LiteralPath $compiler)) { throw 'Instala y activa Emscripten 4.0.23 según el README.' }
$imgui = Join-Path $deps 'imgui'
$editor = Join-Path $deps 'imgui-node-editor'
$previousConfig = $env:EM_CONFIG
$env:EM_CONFIG = Join-Path $sdk '.emscripten'

try {
    $sources = @(
        "$binding/native/editor.cpp", "$binding/native/graph.cpp",
        "$binding/native/header.cpp",
        "$imgui/imgui.cpp", "$imgui/imgui_draw.cpp", "$imgui/imgui_tables.cpp", "$imgui/imgui_widgets.cpp",
        "$imgui/backends/imgui_impl_opengl3.cpp",
        "$editor/crude_json.cpp", "$editor/imgui_canvas.cpp",
        "$editor/imgui_node_editor.cpp", "$editor/imgui_node_editor_api.cpp"
    )
    $options = @(
        '-std=c++17', '-O3', '-DNDEBUG', '-DIMGUI_IMPL_OPENGL_ES3',
        "-I$imgui", "-I$imgui/backends", "-I$editor",
        '--no-entry', '-sMODULARIZE=1', '-sEXPORT_ES6=1', '-sENVIRONMENT=web',
        '-sALLOW_MEMORY_GROWTH=1', '-sMIN_WEBGL_VERSION=2', '-sMAX_WEBGL_VERSION=2',
        '-sEXPORTED_RUNTIME_METHODS=ccall', '-o', "$binding/editor.mjs"
    )
    & $compiler @sources @options
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    $notice = @('/* @license Dear ImGui and imgui-node-editor',
        (Get-Content -Raw -LiteralPath "$imgui/LICENSE.txt"),
        (Get-Content -Raw -LiteralPath "$editor/LICENSE"), '*/') -join [Environment]::NewLine
    $glue = Join-Path $binding 'editor.mjs'
    $text = $notice + [Environment]::NewLine + ((Get-Content -Raw -LiteralPath $glue).TrimEnd())
    [System.IO.File]::WriteAllText($glue, $text, (New-Object System.Text.UTF8Encoding($false)))
} finally {
    $env:EM_CONFIG = $previousConfig
}
