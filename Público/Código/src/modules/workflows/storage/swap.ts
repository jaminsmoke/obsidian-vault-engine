type Storage = {
  exists: (path: string) => Promise<boolean>;
  move: (from: string, to: string) => Promise<void>;
  recycle: (path: string) => Promise<void>;
};

export async function publishPrepared(
  storage: Storage,
  paths: { current: string; previous: string; prepared: string },
  checkScope: () => void,
): Promise<void> {
  const { current, previous, prepared } = paths;
  let hasCurrent = await storage.exists(current);
  const hasPrevious = await storage.exists(previous);
  checkScope();
  if (hasPrevious) {
    if (hasCurrent) await storage.recycle(previous);
    else {
      await storage.move(previous, current);
      hasCurrent = true;
    }
  }
  checkScope();
  if (hasCurrent) await storage.move(current, previous);
  let installed = false;
  try {
    checkScope();
    await storage.move(prepared, current);
    installed = true;
    checkScope();
  } catch (error) {
    if (installed) await storage.move(current, prepared);
    if (hasCurrent && !(await storage.exists(current))) await storage.move(previous, current);
    throw error;
  }
}
