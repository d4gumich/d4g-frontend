import { expect, test } from "@playwright/test";

test.describe("Data4Good pages", () => {
  test("shows volunteer information and next steps", async ({ page }) => {
    await page.goto("/careers");

    await expect(page).toHaveTitle("Careers | Data4Good");
    await expect(
      page.getByRole("heading", { name: "Volunteer with Data4Good", level: 1 }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "What to expect" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "How it works" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Next steps" }),
    ).toBeVisible();
    await expect(
      page.getByText("These are unpaid volunteer roles."),
    ).toBeVisible();

    await expect(
      page.getByText("around 6-8 hours per week during the school year"),
    ).toBeVisible();

    const applicationLinks = page.getByRole("link", {
      name: "application form",
    });
    await expect(applicationLinks).toHaveCount(2);
    for (const link of await applicationLinks.all()) {
      await expect(link).toHaveAttribute(
        "href",
        "https://forms.gle/yXUSmMMMhYiSkmULA",
      );
    }
    await expect(
      page
        .locator(".next-step")
        .getByRole("link", { name: "application form" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "d4gcenter@gmail.com" }),
    ).toHaveAttribute("href", "mailto:d4gcenter@gmail.com");
    await expect(
      page.getByRole("link", { name: "our projects" }),
    ).toHaveAttribute("href", /\/joinus$/);
  });

  test("is reachable from the top navigation", async ({ page }) => {
    await page.goto("/");

    const careersLink = page
      .getByRole("navigation")
      .getByRole("link", { name: "Careers" });
    await expect(careersLink).toBeVisible();
    await careersLink.click();

    await expect(page).toHaveURL(/\/careers\/?$/);
    await expect(
      page.getByRole("heading", { name: "Volunteer with Data4Good", level: 1 }),
    ).toBeVisible();
  });

  test("is reachable from the footer navigation", async ({ page }) => {
    await page.goto("/");

    const careersLink = page
      .locator(".footer")
      .getByRole("link", { name: "Careers" });
    await expect(careersLink).toBeVisible();
    await expect(careersLink).toHaveAttribute("href", /careers$/);
    await careersLink.click();

    await expect(page).toHaveURL(/\/careers\/?$/);
    await expect(
      page.getByRole("heading", { name: "Volunteer with Data4Good", level: 1 }),
    ).toBeVisible();
  });

  test("shows Careers in the mobile navigation menu", async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      screen: { width: 390, height: 844 },
      isMobile: true,
    });

    try {
      const page = await context.newPage();
      await page.addInitScript(() => {
        Object.defineProperty(window.screen, "width", {
          configurable: true,
          get: () => 390,
        });
      });
      await page.goto("/");
      await page.locator("label.hamburger1").click();

      await expect(page.locator(".nav-links")).toHaveCount(0);
      await expect(page.locator("#navbar .menu1 a")).toHaveText([
        "About",
        "News",
        "Products",
        "Archive",
        "Team",
        "FAQ",
        "Projects",
        "Careers",
      ]);
      const careersLink = page
        .locator("#navbar")
        .getByRole("link", { name: "Careers" });
      await expect(careersLink).toBeVisible();
      await careersLink.click();
      await expect(page).toHaveURL(/\/careers\/?$/);
    } finally {
      await context.close();
    }
  });

  test("uses the site colors and rounded section cards", async ({ page }) => {
    await page.goto("/careers");

    const card = page.locator(".intro-card");
    await expect(card).toBeVisible();
    await expect(card).toHaveCSS("border-radius", "16px");
    await expect(card).toHaveCSS("background-color", "rgb(255, 252, 243)");
    await expect(
      page.getByRole("heading", { name: "What to expect" }),
    ).toHaveCSS("text-decoration-color", "rgb(227, 184, 120)");
  });

  test("shows all projects in their stage groups without project links", async ({
    page,
  }) => {
    await page.goto("/joinus");

    await expect(page).toHaveTitle("Projects | Data4Good");
    await expect(
      page.getByRole("heading", { name: "What We’re Working On" }),
    ).toBeVisible();

    const groups = page.locator(".project-group");
    await expect(groups).toHaveCount(3);
    await expect(
      groups.nth(0).getByRole("heading", { name: "Active and testing" }),
    ).toBeVisible();
    await expect(groups.nth(0).locator(".project-card")).toHaveCount(7);
    await expect(groups.nth(0).locator("h3")).toHaveText([
      "Lighthouse",
      "Chetah 3.0",
      "Socrates",
      "Octo",
      "Data4Good Website",
      "Hangul",
      "North Star",
    ]);
    await expect(groups.nth(0).locator(".status")).toHaveText([
      "Active",
      "Active",
      "Active",
      "Active",
      "Active",
      "Active",
      "Testing",
    ]);

    await expect(
      groups.nth(1).getByRole("heading", { name: "Ready for a new team" }),
    ).toBeVisible();
    await expect(groups.nth(1).locator(".project-card")).toHaveCount(2);
    await expect(groups.nth(1).locator("h3")).toHaveText([
      "Windward",
      "Personas 2.0",
    ]);
    await expect(groups.nth(1).locator(".status")).toHaveText([
      "Ready for a new team",
      "Ready for a new team",
    ]);
    await expect(
      groups.nth(2).getByRole("heading", { name: "Future projects" }),
    ).toBeVisible();
    await expect(groups.nth(2).locator(".project-card")).toHaveCount(2);
    await expect(groups.nth(2).locator("h3")).toHaveText([
      "Heller Report Chatbot",
      "Credibility Index",
    ]);
    await expect(groups.nth(2).locator(".status")).toHaveText([
      "Future semester",
      "Future semester",
    ]);
    await expect(page.locator(".project-card p")).toHaveCount(11);
    await expect(page.locator(".project-card a")).toHaveCount(0);
  });

  test("links the Projects page from the top and bottom navigation", async ({
    page,
  }) => {
    await page.goto("/");

    await expect(page.locator(".nav-links > a")).toHaveText([
      "About",
      "News",
      "Products",
      "Archive",
      "Team",
      "FAQ",
      "Projects",
      "Careers",
    ]);
    await expect(
      page.locator(".nav-links").getByRole("link", { name: "Products" }),
    ).toHaveAttribute("href", /\/products$/);
    const topProjectsLink = page
      .locator(".nav-links")
      .getByRole("link", { name: "Projects" });
    await expect(topProjectsLink).toBeVisible();
    await topProjectsLink.click();
    await expect(page).toHaveURL(/\/joinus\/?$/);
    await expect(
      page.getByRole("heading", { name: "What We’re Working On" }),
    ).toBeVisible();

    await page.goto("/");
    const footerProjectsLink = page
      .locator(".footer")
      .getByRole("link", { name: "Projects" });
    await expect(footerProjectsLink).toBeVisible();
    await footerProjectsLink.click();
    await expect(page).toHaveURL(/\/joinus\/?$/);
  });
});
