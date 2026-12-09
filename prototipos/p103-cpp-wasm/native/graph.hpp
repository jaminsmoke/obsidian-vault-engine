#pragma once

#include <imgui.h>
#include <string>
#include <vector>

struct Pin {
    int id;
    int kind;
    bool input;
    std::string label;
};

struct Node {
    int id;
    std::string title;
    std::string detail;
    ImVec2 position;
    int family;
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

void drawGraph(std::vector<Node>& nodes, const std::vector<Link>& links, bool fit);
