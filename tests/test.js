import { expect, test } from "@playwright/test";

test("index page has expected h1", async ({ page }) => {
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "Welcome to SvelteKit" }),
  ).toBeVisible();
});

test("executive team displays the correct member details", async ({ page }) => {
  await page.goto("/team");

  const sections = page.locator(".cards > *");
  await expect(sections.nth(0).getByRole("heading")).toHaveText(
    "Executive Team",
  );
  await expect(sections.nth(3).getByRole("heading")).toHaveText(
    "Data Science Team",
  );

  const members = [
    {
      name: "Edward G. Happ",
      position: "President and Chair",
      description:
        "Edward G. Happ is the founder and volunteer President and Chair of the Data4Good Center. He is a former Executive Fellow at the University of Michigan School of Information, where he taught and advised student research. He is the former Global CIO at the International Federation of Red Cross and Red Crescent Societies (IFRC) and Save the Children. He is Co-founder, former Chairman, and a Leadership Fellow of NetHope, a US-based consortium of leading international relief, development, and conservation nonprofits focused on technology and collaboration. He has over 20 years of board experience at NetHope, NTEN, and ecclesiastical organizations.",
      linkedin: "https://www.linkedin.com/in/edward-g-happ/",
    },
    {
      name: "Romanus Berg",
      position: "Vice Chair and Secretary",
      description:
        "Romanus Berg is the volunteer Vice Chair and Secretary of the Data4Good Center and an advisor to its founder and team. He led the center's incorporation and its 501(c)(3) application. He founded 1o1.org, which partners with the center on Socrates, a structured inquiry system. He is the former Chief Operating Officer and CIO at Ashoka and the former Vice President of Operations and CIO at Oceana. He served on the board of NetHope from 2009 to 2018.",
      linkedin: "https://www.linkedin.com/in/romanusberg/",
    },
  ];

  for (const [index, member] of members.entries()) {
    const card = sections.nth(index + 1);
    await expect(
      card.getByRole("heading", { name: member.name, exact: true }),
    ).toBeVisible();
    const position = card.getByRole("heading", { level: 4 });
    await expect(position).toBeVisible();
    await expect(position).toHaveText(member.position);
    const description = card.locator("p");
    await expect(description).toBeVisible();
    await expect(description).toHaveText(member.description);
    await expect(card.getByRole("link", { name: member.name })).toHaveAttribute(
      "href",
      member.linkedin,
    );
    await expect(card.getByRole("img", { name: member.name })).toBeVisible();
  }
});
