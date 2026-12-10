import { expect, it } from "vitest";
import { nextSheetState } from "../src/wallets/apple-pay-sheet.js";

it("unlocks checkout when the sheet is dismissed", () => {
  expect(nextSheetState("open", "dismiss")).toBe("idle");
});

it("unlocks checkout when the sheet is dismissed during authorization", () => {
  expect(nextSheetState("authorizing", "dismiss")).toBe("idle");
});

it("keeps a completed payment when the sheet closes", () => {
  expect(nextSheetState("paid", "dismiss")).toBe("paid");
});
