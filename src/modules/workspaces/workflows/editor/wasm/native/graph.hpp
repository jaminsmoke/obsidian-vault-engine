#pragma once

#include <imgui.h>
#include <string>
#include <vector>

struct Pin {
    int id;
    int kind;
    bool input;
    int row;
    std::string label;
};

struct HeaderStyle;

struct Node {
    int id;
    std::string title;
    std::string detail;
    std::string annotation;
    const HeaderStyle* header;
    std::string status;
    ImVec2 position;
    int state = 0;
    std::vector<Pin> pins;
};

struct Link {
    int id;
    int source;
    int target;
    int kind;
    bool active = false;
};

struct Theme {
    ImVec4 bg = ImVec4(0.10f, 0.09f, 0.13f, 1);
    ImVec4 nodeBg = ImVec4(0.16f, 0.15f, 0.20f, 1);
    ImVec4 text = ImVec4(0.86f, 0.84f, 0.90f, 1);
    ImVec4 muted = ImVec4(0.65f, 0.62f, 0.72f, 1);
    ImVec4 border = ImVec4(0.30f, 0.28f, 0.36f, 1);
    ImVec4 accent = ImVec4(0.75f, 0.64f, 0.98f, 1);
    ImVec4 grid = ImVec4(0.30f, 0.28f, 0.36f, 1);
    bool light = false;
};

extern Theme gTheme;

void drawGraph(const std::vector<Node>& nodes, const std::vector<Link>& links, bool fit);
