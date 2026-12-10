export type SheetState = "idle" | "open" | "authorizing" | "paid";
export type SheetEvent = "open" | "authorize" | "succeed" | "dismiss";

/** Track the Apple Pay sheet so that checkout unlocks when the shopper dismisses it. */
export function nextSheetState(state: SheetState, event: SheetEvent): SheetState {
  if (state === "idle" && event === "open") return "open";
  if (state === "open" && event === "authorize") return "authorizing";
  if (state === "authorizing" && event === "succeed") return "paid";
  if (state === "open" && event === "dismiss") return "idle";
  return state;
}
