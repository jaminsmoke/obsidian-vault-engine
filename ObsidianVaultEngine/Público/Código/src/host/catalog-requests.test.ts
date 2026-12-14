import { expect, test } from "bun:test";
import { CatalogRequest } from "./catalog-requests";

test("shares the current refresh and rejects a late response from the previous connection", async () => {
  const request = new CatalogRequest<string>();
  let connection = "A";
  const identity = () => connection;
  let finish!: () => void;
  const blocked = new Promise<void>((resolve) => { finish = resolve; });
  const applied: string[] = [];
  const first = request.load(identity, async (assertCurrent) => {
    await blocked;
    assertCurrent();
    applied.push("A");
    return ["A"];
  });
  expect(request.load(identity, () => Promise.resolve(["duplicated"]))).toBe(first);
  const failure = first.catch((error: unknown) => error);
  await Promise.resolve();
  connection = "B";
  await request.load(identity, (assertCurrent) => {
    assertCurrent();
    applied.push("B");
    return Promise.resolve(["B"]);
  });
  finish();
  expect(await failure).toBeInstanceOf(Error);
  expect(applied).toEqual(["B"]);
});

test("invalidation prevents an old refresh from publishing even with the same configuration", async () => {
  const request = new CatalogRequest<string>();
  const first = request.load(() => "A", () => Promise.resolve(["A"])).catch((error: unknown) => error);
  request.invalidate();
  expect(await first).toBeInstanceOf(Error);
  expect(await request.load(() => "A", () => Promise.resolve(["retry"]))).toEqual(["retry"]);
});
