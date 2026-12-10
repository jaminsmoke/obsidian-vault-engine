export type WorkpageOpening = { path: string; isCurrent: () => boolean };

const openings = new WeakMap<HTMLElement, WorkpageOpening>();

export function registerWorkpageOpening(root: HTMLElement, opening: WorkpageOpening): void {
  openings.set(root, opening);
}

export function workpageOpeningFor(element: HTMLElement, sourcePath: string): WorkpageOpening | undefined {
  for (let parent: HTMLElement | null = element; parent; parent = parent.parentElement) {
    const opening = openings.get(parent);
    if (opening) return opening.path === sourcePath && opening.isCurrent() ? opening : undefined;
  }
  return undefined;
}
