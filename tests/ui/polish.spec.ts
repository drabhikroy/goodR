import { expect, test, type Page } from "@playwright/test";
import { expectReady, newFileWith, openExample, runLine } from "./helpers";

// The fourteen improvements made together: warnings, undo, progress,
// safety for unsaved work, quick help, snippets, focus mode, Paper, data
// and plot edits that write code, the reactive map, and the live report.

/** The stage, where the output in front is shown. */
function stage(page: Page) {
  return page.getByRole("region", { name: "Stage" });
}

/** Types a command at the R prompt under the script and runs it. */
async function typeAtPrompt(page: Page, code: string) {
  const input = page.getByRole("textbox", { name: "R console input" });
  await input.click();
  await page.keyboard.insertText(code);
  await page.keyboard.press("Enter");
}

test("a warning is explained in plain words, with R's own message one press away", async ({ page }) => {
  await openExample(page);
  await newFileWith(page, 'as.numeric(c("1", "x", "3"))');
  await runLine(page);
  const warning = stage(page).getByRole("group", { name: /^Warning: Some values could not be turned into numbers/ });
  await expect(warning).toBeVisible();
  await expect(stage(page)).toContainText("[1]  1 NA  3");
  await warning.getByRole("button", { name: "Show the R message" }).click();
  await expect(warning).toContainText("NAs introduced by coercion");
});

test("a failed install says which system library is missing, with the command to copy", async ({ page }) => {
  await openExample(page);
  await typeAtPrompt(page, 'install.packages("xml2")');
  const warning = stage(page).getByRole("group", { name: /^Warning: xml2 did not install/ });
  await expect(warning).toBeVisible();
  await expect(warning).toContainText("needs libxml2");
  await expect(warning.locator("code")).toHaveText("brew install libxml2");
  // The long build log is folded away, and one press brings it back.
  await expect(stage(page).getByLabel("Install log")).toHaveCount(0);
  await stage(page).getByRole("button", { name: "Show the install log" }).click();
  await expect(stage(page).getByLabel("Install log")).toContainText("ANTICONF ERROR");
});

test("Undo puts back what the last run changed, from the stage or the Run menu", async ({ page }) => {
  await openExample(page);
  await newFileWith(page, "x <- 1\ny <- aggregate(1)\nx");
  // One press of Run file is one run.
  await page.keyboard.press("Control+Shift+Enter");
  await expect(stage(page)).toContainText("[1] 1");
  const chips = page.locator("#object-chips");
  await expect(chips.getByRole("button", { name: /^y / })).toBeVisible();
  await stage(page).getByRole("button", { name: "Undo run" }).click();
  await expect(page.locator(".notice")).toContainText("Undid the last run. Removed x and y, which the run made.");
  await expect(chips.getByRole("button", { name: /^y / })).toHaveCount(0);
  await expect(stage(page)).toContainText("Undone. The objects this run changed are back as they were.");
  // There is nothing more to undo, and the Run menu says so by graying it.
  await expect(stage(page).getByRole("button", { name: "Undo run" })).toHaveCount(0);
  await page.getByRole("button", { name: "More ways to run" }).click();
  await expect(page.getByRole("menuitem", { name: /Undo the last run/ })).toBeDisabled();
  await page.keyboard.press("Escape");
  // The shortcut works for a command typed at the prompt too.
  await typeAtPrompt(page, "z <- 5");
  await expect(chips.getByRole("button", { name: /^z / })).toBeVisible();
  await page.keyboard.press("Alt+Control+z");
  await expect(page.locator(".notice")).toContainText("Removed z");
  await expect(chips.getByRole("button", { name: /^z / })).toHaveCount(0);
});

test("a slow run shows its progress, then where its time went", async ({ page }) => {
  await openExample(page);
  await newFileWith(page, "slow_fit(penguins)");
  await runLine(page);
  const progress = page.locator(".run-progress");
  await expect(progress).toContainText("Running line 1");
  await expect(progress.getByRole("button", { name: "Stop" })).toBeVisible();
  await expect(progress).toHaveCount(0, { timeout: 5000 });
  await stage(page).getByRole("button", { name: /see where the time went/ }).click();
  const spent = stage(page).getByRole("group", { name: "Where the time went" });
  await expect(spent).toContainText("lm.fit");
  await expect(spent).toContainText("79 percent");
});

test("a run that mostly waited says so instead of listing functions", async ({ page }) => {
  await openExample(page);
  await newFileWith(page, "Sys.sleep(2.2)");
  await runLine(page);
  await stage(page).getByRole("button", { name: /see where the time went/ }).click({ timeout: 6000 });
  await expect(stage(page).getByRole("group", { name: "Where the time went" })).toContainText("waiting rather than working");
});
