export class PendingRuns<Result> {
  private readonly runs = new Map<string, Promise<Result>>();

  share(key: string, start: () => Promise<Result>): Promise<Result> {
    const active = this.runs.get(key);
    if (active) return active;
    const pending = Promise.resolve().then(start).finally(() => this.runs.delete(key));
    this.runs.set(key, pending);
    return pending;
  }
}
