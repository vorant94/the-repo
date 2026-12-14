import { expect, test } from "@playwright/test";

test(
  "heading links appear on hover and navigate to the section",
  {
    tag: ["@desktop"],
  },
  async ({ page }, testInfo) => {
    await page.goto("/en/posts/typescript-monorepos-are-a-mess");

    const heading = page.locator("article h2").first();
    const link = heading.getByRole("link");
    const icon = link.locator("span");

    await heading.scrollIntoViewIfNeeded();
    await page.locator("header").first().hover();
    await expect(icon).toHaveCSS("visibility", "hidden");
    await page.screenshot({ path: testInfo.outputPath("heading-default.png") });
    await heading.hover();
    await expect(icon).toHaveCSS("visibility", "visible");
    await page.screenshot({ path: testInfo.outputPath("heading-hover.png") });
    await expect(link).toHaveAccessibleName("Why TypeScript?");
    await link.click();
    await expect(page).toHaveURL(
      "/en/posts/typescript-monorepos-are-a-mess#why-typescript",
    );

    await page.locator("header").first().hover();
    await expect(icon).toHaveCSS("visibility", "hidden");
  },
);

test("Markdown preserves reading time, highlighted code, links, and footnotes", {
  tag: ["@desktop", "@mobile"],
}, async ({ page }) => {
  await page.goto("/en/posts/typescript-monorepos-are-a-mess");

  await expect(page.getByText("16 min read", { exact: true })).toBeVisible();
  await expect(page.locator("article pre.astro-code")).toHaveCount(10);
  const externalLink = page.locator('article a[href="https://astro.build"]');
  await expect(externalLink).toHaveAttribute("target", "_blank");
  await expect(externalLink).toHaveAttribute("rel", "nofollow");
  await expect(page.locator("#user-content-fn-1")).toHaveCount(1);
  await expect(
    page.locator('a[data-footnote-backref][href="#user-content-fnref-1"]'),
  ).toHaveCount(1);
});

test("Cyrillic heading links keep their existing section IDs", {
  tag: ["@desktop", "@mobile"],
}, async ({ page }) => {
  await page.goto("/ru/posts/why-brave-new-world-is-actually-a-utopia");

  await expect(page.getByText("7 мин чтения", { exact: true })).toBeVisible();
  const heading = page.locator("article h2").first();
  await expect(heading).toHaveAttribute("id", "перед-тем-как-начать");
  await expect(heading.getByRole("link")).toHaveAttribute(
    "href",
    "#перед-тем-как-начать",
  );
});
