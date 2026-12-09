#include "graph.hpp"
#include <imgui_node_editor.h>
#include <algorithm>
#include <cmath>
#include <emscripten.h>

namespace ed = ax::NodeEditor;

EM_JS(int, validate_link, (int first, int second), { return Module['validateLink'](first, second); });
EM_JS(void, submit_link, (int first, int second), { Module['submitLink'](first, second); });

namespace {
ImColor pinColor(int kind) {
    switch (kind) {
        case 1: return ImColor(102, 191, 225);
        case 2: return ImColor(237, 177, 108);
        case 3: return ImColor(191, 157, 241);
        case 4: return ImColor(139, 207, 159);
        default: return ImColor(215, 210, 230);
    }
}

ImVec4 familyColor(int family) {
    switch (family) {
        case 1: return ImVec4(0.52f, 0.79f, 0.91f, 1);
        case 2: return ImVec4(0.90f, 0.66f, 0.50f, 1);
        case 3: return ImVec4(0.56f, 0.82f, 0.68f, 1);
        default: return ImVec4(0.75f, 0.62f, 0.93f, 1);
    }
}

void drawPin(const Pin& pin, ImVec2 center) {
    const auto kind = pin.input ? ed::PinKind::Input : ed::PinKind::Output;
    ed::BeginPin(pin.id, kind);
    ed::PinRect(ImVec2(center.x - 7, center.y - 7), ImVec2(center.x + 7, center.y + 7));
    ed::PinPivotRect(center, center);
    const auto color = pinColor(pin.kind);
    auto* ink = ImGui::GetWindowDrawList();
    if (pin.kind == 0) {
        ink->AddTriangleFilled(ImVec2(center.x - 4, center.y - 5),
            ImVec2(center.x - 4, center.y + 5), ImVec2(center.x + 5, center.y), color);
    } else if (pin.kind == 1) {
        ink->AddRectFilled(ImVec2(center.x - 4, center.y - 4),
            ImVec2(center.x + 4, center.y + 4), color, 2);
    } else {
        ink->AddCircle(center, 4, color, 0, 2);
    }
    const float labelWidth = ImGui::CalcTextSize(pin.label.c_str()).x;
    ink->AddText(ImVec2(pin.input ? center.x + 11 : center.x - 11 - labelWidth,
        center.y - ImGui::GetFontSize() * 0.5f), color, pin.label.c_str());
    ed::EndPin();
}

void drawNode(const Node& node) {
    if (node.state != 0) {
        const auto color = node.state == 1 ? ImVec4(1, 0.77f, 0.45f, 1)
            : ImVec4(0.31f, 0.49f, 0.40f, 1);
        ed::PushStyleColor(ed::StyleColor_NodeBorder, color);
    }
    ed::BeginNode(node.id);
    ImGui::BeginGroup();
    ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + 210.0f);
    ImGui::TextColored(familyColor(node.family), "%s", node.title.c_str());
    ImGui::TextDisabled("%s", node.detail.c_str());
    ImGui::PopTextWrapPos();
    const ImVec2 corner = ImGui::GetCursorScreenPos();
    int rows = 1;
    for (const Pin& pin : node.pins) {
        rows = std::max(rows, pin.row + 1);
        drawPin(pin, ImVec2(corner.x + (pin.input ? 4 : 206), corner.y + 13 + 23 * pin.row));
    }
    ImGui::Dummy(ImVec2(210, 5 + 23 * rows));
    ImGui::EndGroup();
    ed::EndNode();
    if (node.state != 0) ed::PopStyleColor();
}
}

void drawGraph(const std::vector<Node>& nodes, const std::vector<Link>& links, bool fit) {
    for (const Node& node : nodes) drawNode(node);
    for (const Link& link : links) {
        const auto color = link.active ? ImColor(255, 195, 110) : pinColor(link.kind);
        const float width = link.active ? 3.8f + 0.7f * std::sin(ImGui::GetTime() * 14) : 1.8f;
        ed::Link(link.id, link.source, link.target, color, width);
    }
    if (ed::BeginCreate()) {
        ed::PinId first, second;
        if (ed::QueryNewLink(&first, &second) && first && second) {
            const int source = static_cast<int>(first.Get());
            const int target = static_cast<int>(second.Get());
            if (validate_link(source, target)) {
                if (ed::AcceptNewItem(ImColor(198, 185, 225), 2.5f)) submit_link(source, target);
            } else {
                ed::RejectNewItem(ImColor(229, 107, 130), 2.5f);
            }
        }
        ed::EndCreate();
    }
    if (fit && !nodes.empty()) ed::NavigateToContent(0.0f);
}
