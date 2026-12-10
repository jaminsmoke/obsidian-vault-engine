import { FuzzySuggestModal, setIcon, type App, type FuzzyMatch } from "obsidian";

export type WorkflowChoice<T> = {
  value: T;
  title: string;
  detail: string;
  icon: string;
};

export class WorkflowPicker<T> extends FuzzySuggestModal<WorkflowChoice<T>> {
  constructor(
    app: App,
    title: string,
    private readonly choices: WorkflowChoice<T>[],
    private readonly choose: (value: T) => void,
  ) {
    super(app);
    this.setPlaceholder(title);
  }

  getItems(): WorkflowChoice<T>[] {
    return this.choices;
  }

  getItemText(choice: WorkflowChoice<T>): string {
    return `${choice.title} ${choice.detail}`;
  }

  renderSuggestion(match: FuzzyMatch<WorkflowChoice<T>>, el: HTMLElement): void {
    const row = el.createDiv({ cls: "composio-workflow-picker-row" });
    const icon = row.createSpan({ cls: "composio-workflow-icon", attr: { "aria-hidden": "true" } });
    setIcon(icon, match.item.icon);
    const text = row.createDiv();
    text.createDiv({ text: match.item.title });
    text.createDiv({ cls: "composio-workflow-detail", text: match.item.detail });
  }

  onChooseItem(choice: WorkflowChoice<T>): void {
    this.choose(choice.value);
  }
}
