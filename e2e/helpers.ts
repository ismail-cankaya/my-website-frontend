import { expect, type Locator } from "@playwright/test";

// Clicks an element far down a page in a stable way.
//
// Playwright scrolls the element into view with an instant jump. Lenis (smooth scrolling)
// can still be gliding at that moment and move the page under the pointer, so the click
// lands somewhere else. Here we scroll first, wait until Lenis has stopped (it marks
// <html> with the "lenis-scrolling" class while it moves) and only then click.
export async function clickWhenSettled(target: Locator) {
  await target.scrollIntoViewIfNeeded();
  await expect(target.page().locator("html")).not.toHaveClass(/lenis-scrolling/);
  await expect(target).toBeInViewport();
  await target.click();
}
