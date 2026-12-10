export class BasePublications {
  private readonly tails = new Map<string, Promise<void>>();

  enqueue(path: string, publish: () => Promise<void>): Promise<void> {
    const previous = this.tails.get(path) ?? Promise.resolve();
    const task = previous.catch(() => {}).then(publish).finally(() => {
      if (this.tails.get(path) === task) this.tails.delete(path);
    });
    this.tails.set(path, task);
    return task;
  }
}
