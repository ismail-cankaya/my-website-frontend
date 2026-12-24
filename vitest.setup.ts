import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

// Unmount rendered components after every test so tests stay independent.
afterEach(() => {
  cleanup();
});

// jsdom has <dialog> but not its methods. A small stand-in: open/close only
// toggle the "open" attribute (enough for the admin panel's ConfirmDialog tests).
if (typeof HTMLDialogElement !== "undefined" && !HTMLDialogElement.prototype.showModal) {
  HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
    this.setAttribute("open", "");
  };
  HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
    this.removeAttribute("open");
  };
}

// jsdom draws nothing, so it cannot measure text. The post editor (ProseMirror)
// asks for positions on the screen after a click; empty answers are enough.
Range.prototype.getClientRects ??= () => [] as unknown as DOMRectList;
Range.prototype.getBoundingClientRect ??= () => new DOMRect();
document.elementFromPoint ??= () => null;
