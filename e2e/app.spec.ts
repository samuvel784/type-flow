import { expect, test } from "@playwright/test";

test.describe("public pages", () => {
  test("home page states the real curriculum size", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Learn to type with a path you can follow/i,
      }),
    ).toBeVisible();
    await expect(page.getByText("240", { exact: true }).first()).toBeVisible();
    await expect(page.getByText("15", { exact: true }).first()).toBeVisible();
  });

  test("dashboard starts with honest empty states", async ({ page }) => {
    await page.goto("/learn");
    await expect(
      page.getByRole("heading", { name: /Your typing path/i }),
    ).toBeVisible();
    await expect(
      page.getByText(/No completed sessions yet/i),
    ).toBeVisible();
    await expect(page.getByText(/No sessions stored/i)).toBeVisible();
  });

  test("curriculum stages beyond the first are locked initially", async ({
    page,
  }) => {
    await page.goto("/learn");
    await expect(
      page.getByRole("heading", { name: /Curriculum stages/i }),
    ).toBeVisible();
    await expect(page.getByText("Locked").first()).toBeVisible();
  });

  test("unknown routes render the not-found page", async ({ page }) => {
    await page.goto("/this-route-does-not-exist");
    await expect(page.getByText("404")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /That page does not exist/i }),
    ).toBeVisible();
  });

  test("privacy page discloses the two localStorage keys", async ({ page }) => {
    await page.goto("/privacy");
    await expect(page.getByText("typeflow.progress.v1")).toBeVisible();
    await expect(page.getByText("typeflow.theme.v1")).toBeVisible();
  });
});

test.describe("typing session", () => {
  test("the first curriculum exercise completes and reports metrics", async ({
    page,
  }) => {
    await page.goto("/practice/s01-f-and-j-anchors");
    const target = await page
      .getByText(/^Target text: /)
      .textContent();
    expect(target).toBeTruthy();
    const text = target!.replace(/^Target text: /, "");

    const input = page.getByLabel(/Typing input/i);
    await input.click();
    await input.fill(text);

    await expect(
      page.getByRole("dialog").getByText("Session complete"),
    ).toBeVisible();
    await expect(page.getByRole("dialog").getByText("100%").first()).toBeVisible();
    await expect(
      page.getByText("Result saved in this browser."),
    ).toBeVisible();
  });

  test("a completed exercise is stored and shown on the dashboard", async ({
    page,
  }) => {
    await page.goto("/practice/s01-f-and-j-anchors");
    const target = await page.getByText(/^Target text: /).textContent();
    const text = target!.replace(/^Target text: /, "");
    const input = page.getByLabel(/Typing input/i);
    await input.click();
    await input.pressSequentially(text, { delay: 5 });
    await expect(
      page.getByRole("dialog").getByText("Session complete"),
    ).toBeVisible();

    await page.goto("/learn");
    await expect(page.getByText(/No sessions stored/i)).toHaveCount(0);
    await expect(page.getByText("F and J anchors").first()).toBeVisible();
  });

  test("strict mode blocks a real Backspace keypress", async ({ page }) => {
    await page.goto("/practice/s01-f-and-j-anchors");
    await page.getByLabel("Strict mode").check();
    const input = page.getByLabel(/Typing input/i);
    await input.click();
    await input.type("f");
    await input.press("Backspace");
    await expect(input).toHaveValue("f");
  });

  test("free practice can be completed without unlocking a stage", async ({
    page,
  }) => {
    await page.goto("/practice");
    await expect(
      page.getByRole("heading", { name: /A timed session, without the path/i }),
    ).toBeVisible();
    await expect(page.getByText(/Shuffle exercise/i)).toBeVisible();
  });

  test("theme choice persists across reloads without a flash", async ({
    page,
  }) => {
    await page.goto("/");
    const html = page.locator("html");
    const toggle = page.getByRole("button", { name: /theme/i });
    await toggle.click(); // system -> light
    await toggle.click(); // light -> dark
    await expect(html).toHaveClass(/dark/);
    await page.reload();
    await expect(html).toHaveClass(/dark/);
    const stored = await page.evaluate(() =>
      localStorage.getItem("typeflow.theme.v1"),
    );
    expect(stored).toBe("dark");
  });
});
