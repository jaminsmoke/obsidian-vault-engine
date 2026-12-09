#include "graph.hpp"
#include <GLES3/gl3.h>
#include <emscripten.h>
#include <emscripten/html5.h>
#include <imgui_impl_opengl3.h>
#include <imgui_node_editor.h>

namespace ed = ax::NodeEditor;

namespace {
EMSCRIPTEN_WEBGL_CONTEXT_HANDLE webgl = 0;
ed::EditorContext* editor = nullptr;
std::vector<Node> nodes;
std::vector<Link> links;
bool fit = true;

Node* findNode(int id) {
    for (Node& node : nodes) {
        if (node.id == id) return &node;
    }
    return nullptr;
}
}

extern "C" {
EMSCRIPTEN_KEEPALIVE int lab_init(const char* canvasSelector) {
    EmscriptenWebGLContextAttributes attrs;
    emscripten_webgl_init_context_attributes(&attrs);
    attrs.majorVersion = 2;
    attrs.alpha = false;
    webgl = emscripten_webgl_create_context(canvasSelector, &attrs);
    if (webgl <= 0) return 0;
    emscripten_webgl_make_context_current(webgl);
    ImGui::CreateContext();
    ImGui::GetIO().IniFilename = nullptr;
    ImGui::StyleColorsDark();
    if (!ImGui_ImplOpenGL3_Init("#version 300 es")) return 0;
    ed::Config config;
    config.SettingsFile = nullptr;
    editor = ed::CreateEditor(&config);
    ed::SetCurrentEditor(editor);
    ed::GetStyle().Colors[ed::StyleColor_Bg] = ImVec4(0.10f, 0.09f, 0.13f, 1);
    ed::GetStyle().Colors[ed::StyleColor_NodeBg] = ImVec4(0.16f, 0.15f, 0.20f, 1);
    return 1;
}

EMSCRIPTEN_KEEPALIVE void lab_node(int id, const char* title, const char* detail, int family, float x, float y) {
    nodes.push_back({id, title, detail, ImVec2(x, y), family, 0, {}});
    ed::SetNodePosition(id, ImVec2(x, y));
}

EMSCRIPTEN_KEEPALIVE void lab_pin(int nodeId, int id, int kind, int input, int row, const char* label) {
    if (auto* node = findNode(nodeId)) node->pins.push_back({id, kind, input != 0, row, label});
}

EMSCRIPTEN_KEEPALIVE void lab_clear_graph() {
    nodes.clear();
    links.clear();
}

EMSCRIPTEN_KEEPALIVE void lab_select(int id, int link) {
    ed::ClearSelection();
    if (id > 0) {
        if (link) ed::SelectLink(id);
        else ed::SelectNode(id);
    }
}

EMSCRIPTEN_KEEPALIVE int lab_selected_node() {
    ed::NodeId selected;
    return ed::GetSelectedNodes(&selected, 1) ? static_cast<int>(selected.Get()) : 0;
}

EMSCRIPTEN_KEEPALIVE int lab_selected_link() {
    ed::LinkId selected;
    return ed::GetSelectedLinks(&selected, 1) ? static_cast<int>(selected.Get()) : 0;
}

EMSCRIPTEN_KEEPALIVE void lab_delete_node(int id) { ed::DeleteNode(id); }
EMSCRIPTEN_KEEPALIVE void lab_delete_link(int id) { ed::DeleteLink(id); }

EMSCRIPTEN_KEEPALIVE void lab_link(int id, int source, int target, int kind) {
    links.push_back({id, source, target, kind});
}

EMSCRIPTEN_KEEPALIVE void lab_pointer(float x, float y, int button, int down) {
    auto& io = ImGui::GetIO();
    io.AddMousePosEvent(x, y);
    if (button >= 0) io.AddMouseButtonEvent(button, down != 0);
}

EMSCRIPTEN_KEEPALIVE void lab_wheel(float x, float y) {
    ImGui::GetIO().AddMouseWheelEvent(x, y);
}

EMSCRIPTEN_KEEPALIVE void lab_fit() { fit = true; }

EMSCRIPTEN_KEEPALIVE int lab_hovered_node() { return static_cast<int>(ed::GetHoveredNode().Get()); }
EMSCRIPTEN_KEEPALIVE int lab_hovered_link() { return static_cast<int>(ed::GetHoveredLink().Get()); }
EMSCRIPTEN_KEEPALIVE float lab_canvas_x(float x, float y) { return ed::ScreenToCanvas(ImVec2(x, y)).x; }
EMSCRIPTEN_KEEPALIVE float lab_canvas_y(float x, float y) { return ed::ScreenToCanvas(ImVec2(x, y)).y; }
EMSCRIPTEN_KEEPALIVE void lab_reveal_node() { ed::NavigateToSelection(false, 0.18f); }


EMSCRIPTEN_KEEPALIVE void lab_node_state(int id, int state) {
    if (auto* node = findNode(id)) node->state = state;
}

EMSCRIPTEN_KEEPALIVE void lab_link_state(int id, int active) {
    for (Link& link : links) {
        if (link.id == id) link.active = active != 0;
    }
}

EMSCRIPTEN_KEEPALIVE float lab_node_x(int id) { return ed::GetNodePosition(id).x; }
EMSCRIPTEN_KEEPALIVE float lab_node_y(int id) { return ed::GetNodePosition(id).y; }
EMSCRIPTEN_KEEPALIVE void lab_move_node(int id, float x, float y) { ed::SetNodePosition(id, ImVec2(x, y)); }

EMSCRIPTEN_KEEPALIVE void lab_frame(float width, float height, float scale, float dt) {
    emscripten_webgl_make_context_current(webgl);
    ImGui_ImplOpenGL3_NewFrame();
    auto& io = ImGui::GetIO();
    io.DisplaySize = ImVec2(width, height);
    io.DisplayFramebufferScale = ImVec2(scale, scale);
    io.DeltaTime = dt;
    ImGui::NewFrame();
    ImGui::SetNextWindowPos(ImVec2(0, 0));
    ImGui::SetNextWindowSize(ImVec2(width, height));
    ImGui::PushStyleVar(ImGuiStyleVar_WindowPadding, ImVec2(0, 0));
    ImGui::Begin("Editor de workflows", nullptr, ImGuiWindowFlags_NoDecoration | ImGuiWindowFlags_NoMove |
        ImGuiWindowFlags_NoSavedSettings | ImGuiWindowFlags_NoScrollbar);
    ed::Begin("Workflow");
    drawGraph(nodes, links, fit);
    ed::End();
    fit = false;
    ImGui::End();
    ImGui::PopStyleVar();
    ImGui::Render();
    glViewport(0, 0, static_cast<int>(width * scale), static_cast<int>(height * scale));
    glClearColor(0.10f, 0.09f, 0.13f, 1.0f);
    glClear(GL_COLOR_BUFFER_BIT);
    ImGui_ImplOpenGL3_RenderDrawData(ImGui::GetDrawData());
}

EMSCRIPTEN_KEEPALIVE void lab_shutdown() {
    if (webgl > 0) emscripten_webgl_make_context_current(webgl);
    if (editor) {
        ed::SetCurrentEditor(nullptr);
        ed::DestroyEditor(editor);
        editor = nullptr;
    }
    if (ImGui::GetCurrentContext()) {
        if (ImGui::GetIO().BackendRendererUserData) ImGui_ImplOpenGL3_Shutdown();
        ImGui::DestroyContext();
    }
    if (webgl > 0) emscripten_webgl_destroy_context(webgl);
}
}
