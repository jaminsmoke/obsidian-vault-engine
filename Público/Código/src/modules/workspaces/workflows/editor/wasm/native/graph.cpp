#include "graph.hpp"
#include "header.hpp"
#include <imgui_node_editor.h>
#include <algorithm>
#include <cmath>
#include <emscripten.h>
#include <unordered_set>

namespace ed = ax::NodeEditor;

EM_JS(int, validate_link, (int first, int second), { return Module['validateLink'](first, second); });
EM_JS(void, submit_link, (int first, int second), { Module['submitLink'](first, second); });

namespace {
constexpr float kNodeWidth = 250.0f;
constexpr float kRowHeight = 24.0f;

ImVec4 pinColor(int kind) {
    ImVec4 color;
    switch (kind) {
        case 1: color = ImVec4(0.40f, 0.75f, 0.88f, 1); break;
        case 2: color = ImVec4(0.93f, 0.69f, 0.42f, 1); break;
        case 3: color = ImVec4(0.75f, 0.62f, 0.94f, 1); break;
        case 4: color = ImVec4(0.55f, 0.81f, 0.62f, 1); break;
        default: color = ImVec4(0.95f, 0.95f, 0.95f, 1); break;
    }
    if (gTheme.light) {
        color.x *= 0.68f;
        color.y *= 0.68f;
        color.z *= 0.68f;
    }
    return color;
}

ImVec4 stateColor(int state) {
    switch (state) {
        case 1: return ImVec4(1.00f, 0.72f, 0.34f, 1);
        case 2: return ImVec4(0.36f, 0.78f, 0.54f, 1);
        case 3: return ImVec4(0.93f, 0.36f, 0.43f, 1);
        case 4: return ImVec4(0.45f, 0.67f, 0.88f, 1);
        default: return gTheme.border;
    }
}

std::string shorten(const std::string& text, size_t maxChars) {
    size_t chars = 0;
    for (size_t index = 0; index < text.size();) {
        const unsigned char lead = static_cast<unsigned char>(text[index]);
        size_t length = 1;
        if ((lead & 0xE0) == 0xC0) length = 2;
        else if ((lead & 0xF0) == 0xE0) length = 3;
        else if ((lead & 0xF8) == 0xF0) length = 4;
        if (index + length > text.size()) break;
        if (chars == maxChars) return text.substr(0, index) + "...";
        ++chars;
        index += length;
    }
    return text;
}

void drawExecPin(ImDrawList* ink, ImVec2 center, ImU32 color, bool connected) {
    // Chevron pointing right (flow direction) for both input and output.
    const ImVec2 points[] = {
        ImVec2(center.x - 6.0f, center.y - 5.0f),
        ImVec2(center.x + 1.0f, center.y - 5.0f),
        ImVec2(center.x + 7.0f, center.y),
        ImVec2(center.x + 1.0f, center.y + 5.0f),
        ImVec2(center.x - 6.0f, center.y + 5.0f),
    };
    if (connected) {
        ink->AddConvexPolyFilled(points, 5, color);
    } else {
        ink->AddPolyline(points, 5, color, ImDrawFlags_Closed, 1.8f);
    }
}

void drawDataPin(ImDrawList* ink, ImVec2 center, ImU32 color, bool connected) {
    if (connected) ink->AddCircleFilled(center, 5.0f, color, 16);
    else ink->AddCircle(center, 5.0f, color, 16, 1.8f);
}

void drawPin(const Pin& pin, ImVec2 center, bool connected) {
    const auto kind = pin.input ? ed::PinKind::Input : ed::PinKind::Output;
    ed::BeginPin(pin.id, kind);
    ed::PinRect(ImVec2(center.x - 7, center.y - 7), ImVec2(center.x + 7, center.y + 7));
    ed::PinPivotRect(center, center);
    const ImVec4 color = pinColor(pin.kind);
    const ImU32 inkColor = ImColor(color.x, color.y, color.z, 1.0f);
    auto* ink = ImGui::GetWindowDrawList();
    if (pin.kind == 0) drawExecPin(ink, center, inkColor, connected);
    else drawDataPin(ink, center, inkColor, connected);
    const std::string label = shorten(pin.label, 14);
    const float labelWidth = ImGui::CalcTextSize(label.c_str()).x;
    ink->AddText(ImVec2(pin.input ? center.x + 11 : center.x - 11 - labelWidth,
        center.y - ImGui::GetFontSize() * 0.5f), ImColor(gTheme.text.x, gTheme.text.y, gTheme.text.z, 1.0f),
        label.c_str());
    ed::EndPin();
}

void drawNode(const Node& node, const std::unordered_set<int>& connectedPins) {
    const ImVec4 border = stateColor(node.state);
    ed::PushStyleColor(ed::StyleColor_NodeBorder, border);
    ed::BeginNode(node.id);
    ImGui::BeginGroup();

    drawHeader(node, kNodeWidth);

    // Execution state is only the border color; no status row in the body.
    const ImVec2 corner = ImGui::GetCursorScreenPos();
    int rows = 1;
    for (const Pin& pin : node.pins) rows = std::max(rows, pin.row + 1);
    ImGui::Dummy(ImVec2(kNodeWidth, 6.0f + kRowHeight * rows));
    for (const Pin& pin : node.pins) {
        const bool connected = connectedPins.count(pin.id) > 0;
        drawPin(pin, ImVec2(corner.x + (pin.input ? 4 : kNodeWidth - 4),
            corner.y + 6.0f + kRowHeight * pin.row + kRowHeight * 0.5f), connected);
    }

    ImGui::EndGroup();
    ed::EndNode();
    ed::PopStyleColor();
}
} // namespace

void drawGraph(const std::vector<Node>& nodes, const std::vector<Link>& links, bool fit) {
    std::unordered_set<int> connectedPins;
    connectedPins.reserve(links.size() * 2);
    for (const Link& link : links) {
        connectedPins.insert(link.source);
        connectedPins.insert(link.target);
    }
    for (const Node& node : nodes) drawNode(node, connectedPins);
    for (const Link& link : links) {
        const bool flow = link.kind == 0;
        ImVec4 color = link.active ? ImVec4(1.0f, 0.76f, 0.43f, 1)
            : (flow ? ImVec4(0.95f, 0.95f, 0.95f, 1) : pinColor(link.kind));
        if (!link.active && flow && gTheme.light) {
            color = ImVec4(0.35f, 0.35f, 0.38f, 1);
        }
        const float width = link.active
            ? 3.8f + 0.7f * std::sin(ImGui::GetTime() * 14)
            : (flow ? 2.8f : 1.5f);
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
