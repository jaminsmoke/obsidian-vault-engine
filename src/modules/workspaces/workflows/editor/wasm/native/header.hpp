#pragma once

#include <string_view>

struct HeaderStyle;
struct Node;

const HeaderStyle& headerStyle(std::string_view type);
void drawHeader(const Node& node, float contentWidth);
