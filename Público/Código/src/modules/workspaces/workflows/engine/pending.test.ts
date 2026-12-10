import { expect, test } from "bun:test";
import { PendingRuns } from "./pending";

test("shares the terminal result and releases the key after success or failure", async () => {
  const pending = new PendingRuns<string>();
  let finish!: (value: string) => void;
  const suspended = new Promise<string>((resolve) => { finish = resolve; });
  const first = pending.share("evento", () => suspended);
  const second = pending.share("evento", () => Promise.reject(new Error("duplicated")));
  expect(second).toBe(first);
  finish("done");
  expect(await second).toBe("done");
  const failure: unknown = await pending.share("evento", () => Promise.reject(new Error("failed")))
    .catch((error: unknown) => error);
  expect(failure).toEqual(new Error("failed"));
  expect(await pending.share("evento", () => Promise.resolve("retry"))).toBe("retry");
});
