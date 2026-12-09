export function controls(doc: Document) {
  function element<K extends keyof HTMLElementTagNameMap>(tag: K, text?: string) {
    const node = doc.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }
  function button(text: string, action: () => void) {
    const control = element("button", text);
    control.type = "button";
    control.onclick = action;
    return control;
  }
  function field(text: string, input: HTMLElement) {
    const label = element("label", text);
    label.append(input);
    return label;
  }
  function options(select: HTMLSelectElement, items: Array<[string, string]>, placeholder?: string) {
    const previous = select.value;
    select.replaceChildren();
    function add(value: string, label: string) {
      const option = element("option", label);
      option.value = value;
      select.append(option);
    }
    if (placeholder) add("", placeholder);
    for (const [value, label] of items) add(value, label);
    if (items.some(([id]) => id === previous)) select.value = previous;
  }
  return { element, button, field, options };
}
