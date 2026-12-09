#include "header.hpp"
#include "graph.hpp"
#include <imgui_internal.h>
#include <imgui_node_editor.h>
#include <algorithm>
#include <initializer_list>

struct HeaderStyle {
    std::string_view key;
    unsigned accent;
    std::initializer_list<std::initializer_list<ImVec2>> strokes;
};

namespace {
constexpr unsigned kEventAccent = 0xe8757b;
constexpr float kLineGap = 4.0f;

struct HeaderLine {
    const std::string& value;
    float size;
    ImU32 color;
};

// Line icons pair with the color of each type. Points use a common 16 × 16 grid.
const HeaderStyle styles[] = {
    {"zap", kEventAccent, {{{9, 1}, {3, 9}, {7, 9}, {6, 15}, {13, 7}, {9, 7}, {9, 1}}}},
    {"file-clock", kEventAccent, {{{6, 13}, {3, 13}, {3, 2}, {9, 2}, {12, 5}, {12, 6}},
                                 {{9, 2}, {9, 5}, {12, 5}},
                                 {{11, 7}, {14, 8}, {15, 11}, {14, 14}, {11, 15}, {8, 14}, {7, 11}, {8, 8}, {11, 7}},
                                 {{11, 9}, {11, 11}, {13, 11}}}},
    {"radio", kEventAccent, {{{7, 8}, {8, 7}, {9, 8}, {8, 9}, {7, 8}},
                            {{5, 5}, {4, 8}, {5, 11}}, {{11, 5}, {12, 8}, {11, 11}},
                            {{3, 3}, {1, 6}, {1, 10}, {3, 13}}, {{13, 3}, {15, 6}, {15, 10}, {13, 13}}}},
    {"history", kEventAccent, {{{2, 6}, {4, 3}, {8, 2}, {12, 3}, {14, 6}, {14, 10}, {12, 13},
                                {8, 14}, {4, 13}, {2, 10}}, {{2, 2}, {2, 6}, {6, 6}}, {{8, 5}, {8, 8}, {11, 10}}}},
    {"tool",      0x4ab3d2, {{{5, 2}, {5, 6}}, {{11, 2}, {11, 6}},
                            {{3, 6}, {13, 6}, {13, 8}, {11, 11}, {5, 11}, {3, 8}, {3, 6}}, {{8, 11}, {8, 15}}}},
    {"dataview",  0x8497e8, {{{3, 4}, {5, 2}, {11, 2}, {13, 4}, {11, 6}, {5, 6}, {3, 4}, {3, 12},
                               {5, 14}, {11, 14}, {13, 12}, {13, 4}}, {{3, 8}, {5, 10}, {11, 10}, {13, 8}}}},
    {"templater", 0xbe8ee1, {{{4, 14}, {4, 2}, {10, 2}, {13, 5}, {13, 14}, {4, 14}},
                            {{10, 2}, {10, 5}, {13, 5}}, {{6, 9}, {11, 9}}, {{8.5f, 6.5f}, {8.5f, 11.5f}}}},
    {"if",        0xeeb15f, {{{3, 8}, {8, 8}, {8, 3}, {13, 3}}, {{8, 8}, {8, 13}, {13, 13}},
                            {{11, 1}, {13, 3}, {11, 5}}, {{11, 11}, {13, 13}, {11, 15}}}},
    {"for",       0xd8905d, {{{12, 6}, {10, 3}, {5, 3}, {3, 5}, {3, 8}}, {{9, 6}, {12, 6}, {12, 3}},
                            {{4, 10}, {6, 13}, {11, 13}, {13, 11}, {13, 8}}, {{7, 10}, {4, 10}, {4, 13}}}},
    {"set",       0xd18cab, {{{3, 5}, {13, 5}}, {{3, 11}, {13, 11}}}},
    {"call",      0x719fcd, {{{3, 3}, {3, 13}, {13, 13}, {13, 9}}, {{7, 9}, {13, 3}},
                            {{8, 3}, {13, 3}, {13, 8}}}},
    {"print",     0x86c26f, {{{3, 3}, {13, 3}, {13, 11}, {3, 11}, {3, 3}},
                            {{8, 11}, {8, 14}}, {{5, 14}, {11, 14}}, {{6, 6}, {10, 6}}, {{6, 8}, {9, 8}}}},
    {"return",    0x56bda8, {{{8, 3}, {3, 3}, {3, 13}, {8, 13}}, {{6, 8}, {14, 8}},
                            {{11, 5}, {14, 8}, {11, 11}}}},
};

ImVec4 accentColor(unsigned rgb) {
    return ImColor(static_cast<int>(rgb >> 16), static_cast<int>((rgb >> 8) & 0xff), static_cast<int>(rgb & 0xff));
}

bool drawText(ImDrawList* ink, ImVec2 origin, float size, float width, ImU32 color, const std::string& value) {
    auto* font = ImGui::GetFont();
    const char* const end = value.data() + value.size();
    const char* visibleEnd;
    font->CalcTextSizeA(size, width, 0.0f, value.data(), end, &visibleEnd);
    if (visibleEnd == end) {
        ink->AddText(font, size, origin, color, value.data(), end);
        return false;
    }

    constexpr char ellipsis[] = "...";
    const float ellipsisWidth = font->CalcTextSizeA(size, width, 0.0f, ellipsis).x;
    font->CalcTextSizeA(size, width - ellipsisWidth, 0.0f, value.data(), end, &visibleEnd);
    const std::string clipped = std::string(value.data(), visibleEnd) + ellipsis;
    ink->AddText(font, size, origin, color, clipped.c_str());
    return true;
}

void drawIcon(ImDrawList* ink, const HeaderStyle& header, ImVec2 center, ImU32 color) {
    for (const auto& stroke : header.strokes) {
        for (const ImVec2& point : stroke) {
            ink->PathLineTo(ImVec2(center.x + point.x - 8.0f, center.y + point.y - 8.0f));
        }
        ink->PathStroke(color, 0, 1.45f);
    }
}

void showFullText(const std::string& value) {
    ImGui::PushStyleVar(ImGuiStyleVar_WindowPadding, ImVec2(8.0f, 6.0f));
    ImGui::PushStyleColor(ImGuiCol_PopupBg, gTheme.nodeBg);
    ImGui::PushStyleColor(ImGuiCol_Text, gTheme.text);
    if (ImGui::BeginTooltip()) {
        ImGui::PushTextWrapPos(ImGui::GetCursorPosX() + 420.0f);
        ImGui::TextUnformatted(value.c_str());
        ImGui::PopTextWrapPos();
        ImGui::EndTooltip();
    }
    ImGui::PopStyleColor(2);
    ImGui::PopStyleVar();
}
}

const HeaderStyle& headerStyle(std::string_view key) {
    for (const HeaderStyle& style : styles) {
        if (style.key == key) return style;
    }
    static const HeaderStyle fallback = {"", 0x98a4b5, {{{4, 4}, {12, 4}, {12, 12}, {4, 12}, {4, 4}}}};
    return fallback;
}

void drawHeader(const Node& node, float contentWidth) {
    auto* ink = ImGui::GetWindowDrawList();
    const ImVec4 padding = ax::NodeEditor::GetStyle().NodePadding;
    const ImVec2 origin = ImGui::GetCursorScreenPos();
    const float fontSize = ImGui::GetFontSize();
    const ImU32 secondary = ImColor(ImLerp(gTheme.text, gTheme.muted, 0.38f));
    const HeaderLine lines[] = {
        {node.title, fontSize + 1.0f, ImColor(gTheme.text)},
        {node.detail, fontSize, secondary},
        {node.annotation, fontSize, secondary},
    };
    float textHeight = 0.0f;
    for (const HeaderLine& line : lines) {
        if (!line.value.empty()) textHeight += line.size + (textHeight > 0.0f ? kLineGap : 0.0f);
    }
    const float height = std::max(fontSize + 23.0f, textHeight + 16.0f);
    const ImVec2 top(origin.x - padding.x + 1.0f, origin.y - padding.y + 1.0f);
    const ImVec2 bottom(origin.x + contentWidth + padding.z - 1.0f, top.y + height);
    ImGui::Dummy(ImVec2(contentWidth, bottom.y - origin.y));

    const ImVec4 accent = accentColor(node.header->accent);
    const ImU32 upper = ImColor(ImLerp(gTheme.nodeBg, accent, gTheme.light ? 0.34f : 0.40f));
    const ImU32 lower = ImColor(ImLerp(gTheme.nodeBg, accent, gTheme.light ? 0.17f : 0.22f));
    const int first = ink->VtxBuffer.Size;
    ink->AddRectFilled(top, bottom, IM_COL32_WHITE, ax::NodeEditor::GetStyle().NodeRounding - 1.0f,
        ImDrawFlags_RoundCornersTop);
    ImGui::ShadeVertsLinearColorGradientKeepAlpha(ink, first, ink->VtxBuffer.Size, top,
        ImVec2(top.x, bottom.y), upper, lower);
    const ImU32 divider = ImColor(ImLerp(gTheme.border, accent, gTheme.light ? 0.39f : 0.54f));
    ink->AddLine(ImVec2(top.x, bottom.y - 0.5f), ImVec2(bottom.x, bottom.y - 0.5f), divider);

    const float mid = (top.y + bottom.y) * 0.5f;
    const ImVec2 icon(origin.x + 12.0f, mid);
    const ImU32 glyph = ImColor(ImLerp(accent, gTheme.text, gTheme.light ? 0.71f : 0.49f));
    const ImU32 chip = ImColor(ImLerp(gTheme.nodeBg, accent, gTheme.light ? 0.10f : 0.16f));
    ink->AddRectFilled(ImVec2(icon.x - 12, icon.y - 12), ImVec2(icon.x + 12, icon.y + 12), chip, 5.0f);
    drawIcon(ink, *node.header, icon, glyph);

    const float textX = origin.x + 33.0f;
    const float textWidth = contentWidth - 33.0f;
    const ImVec2 mouse = ImGui::GetMousePos();
    const bool hoverText = ImGui::IsItemHovered() && mouse.x >= textX;
    float y = mid - textHeight * 0.5f;
    for (const HeaderLine& line : lines) {
        if (line.value.empty()) continue;
        const bool clipped = drawText(ink, ImVec2(textX, y), line.size, textWidth, line.color, line.value);
        const float nextY = y + line.size + kLineGap;
        if (clipped && hoverText && mouse.y >= y - kLineGap * 0.5f && mouse.y < nextY - kLineGap * 0.5f) {
            showFullText(line.value);
        }
        y = nextY;
    }
}
