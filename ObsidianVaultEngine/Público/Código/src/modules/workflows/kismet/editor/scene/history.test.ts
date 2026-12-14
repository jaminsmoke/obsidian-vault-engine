import { expect, test } from "bun:test";
import { addNode, inspect } from "./document";
import { history } from "./history";
import { nodeLibrary } from "../../nodes/library";

const parse = Bun.YAML.parse;

test("history deshace y rehace el documento del editor", () => {
  const draft = inspect({ nodes: [], edges: [] }, parse);
  const log = history(draft, parse);
  const added = addNode(log.value, { definition: nodeLibrary.print }, { x: 10, y: 20 });
  log.commit(added.document);
  expect(log.value.cards.size).toBe(1);
  expect(log.canUndo).toBe(true);
  log.undo();
  expect(log.value.cards.size).toBe(0);
  expect(log.canRedo).toBe(true);
  log.redo();
  expect(log.value.cards.size).toBe(1);
});
