import { expect, test } from "@playwright/test"

// Guards the "chef de projet SI et adoption IA" positioning: the first
// thing a recruiter reads, and what Google and LinkedIn previews show.
const TAGLINE = "Chef de projet SI et adoption IA"

test.describe("Positioning", () => {
  test("home leads with the tagline and points to achievements first", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 1 })).toContainText(TAGLINE)
    const quickLinks = page.getByRole("navigation", { name: "Liens rapides" }).getByRole("link")
    await expect(quickLinks.first()).toContainText("Mes réalisations")
    await expect(page.getByText("TypeScript", { exact: true })).toHaveCount(0)
  })

  test("site name no longer carries Dev2Go", async ({ page }) => {
    await page.goto("/")
    await expect(page).not.toHaveTitle(/Dev2Go/)
  })

  test("Person JSON-LD carries the new job title", async ({ page }) => {
    await page.goto("/")
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents()
    const person = scripts.map((s) => JSON.parse(s)).find((d) => d["@type"] === "Person")
    expect(person.jobTitle).toBe(TAGLINE)
  })

  test("projects page lists achievements before personal projects", async ({ page }) => {
    await page.goto("/projets")
    const sections = await page.getByRole("heading", { level: 2 }).allTextContents()
    expect(sections[0]).toBe("Réalisations")
    const achievements = page.getByRole("article").filter({ hasText: "Parties prenantes" })
    await expect(achievements).toHaveCount(4)
  })

  test("training exercises are gone from the projects page", async ({ page }) => {
    await page.goto("/projets")
    await expect(page.getByText("Garage Parrot")).toHaveCount(0)
    await expect(page.getByText("MyMemory-Nuxt")).toHaveCount(0)
  })

  test("about page tells the career path, not a developer pitch", async ({ page }) => {
    await page.goto("/a-propos")
    await expect(page.getByText("Développeur fullstack basé en France.")).toHaveCount(0)
    await expect(page.getByRole("main")).toContainText("2018")
    await expect(page.getByRole("main")).toContainText("16 ans")
  })

  test("main navigation leads with achievements, without the tech page", async ({ page }) => {
    await page.goto("/")
    // The site only has a toggled overlay menu.
    await page.getByRole("button", { name: "Toggle menu" }).click()
    await expect(page.getByRole("link", { name: "Réalisations" }).first()).toBeVisible()
    await expect(page.getByRole("link", { name: "Technologies" })).toHaveCount(0)
  })

  test("home lists the hand-picked articles", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator('a[href="/blog/poc-double-casquette"]')).toBeVisible()
    await expect(page.locator('a[href="/blog/souverainete-ia-litellm"]')).toBeVisible()
    await expect(page.locator('a[href="/blog/cheatsheet-debian-ubuntu"]')).toHaveCount(0)
  })

  test("blog and contact descriptions match the positioning", async ({ page }) => {
    for (const path of ["/blog", "/contact"]) {
      await page.goto(path)
      const desc = await page.locator('meta[name="description"]').getAttribute("content")
      expect(desc, path).not.toMatch(/full-stack|fullstack/i)
      expect(desc, path).toMatch(/chef de projet SI/i)
    }
  })

  test("achievements are dated", async ({ page }) => {
    await page.goto("/projets")
    for (const label of [
      "Santé · Depuis 2024",
      "Adoption IA · 2026",
      "Aide à la décision · 2026",
      "Formation · 2018-2024",
    ]) {
      await expect(page.getByText(label)).toBeVisible()
    }
  })

  test("home section is titled as a selection", async ({ page }) => {
    await page.goto("/")
    await expect(page.getByRole("heading", { level: 2, name: "Articles choisis" })).toBeVisible()
  })

  test("a revised article exposes its update to search engines", async ({ page, request }) => {
    await page.goto("/blog/mon-parcours")
    const scripts = await page.locator('script[type="application/ld+json"]').allTextContents()
    const post = scripts.map((s) => JSON.parse(s)).find((d) => d["@type"] === "BlogPosting")
    expect(post.dateModified.slice(0, 10)).toBe("2026-12-15")
    expect(post.datePublished.slice(0, 10)).toBe("2026-03-22")

    const xml = await (await request.get("/sitemap.xml")).text()
    expect(xml).toMatch(/blog\/mon-parcours<\/loc>\s*<lastmod>2026-12-15/)
  })

  test("projects name SteriBOP, IQON and Docta-nm", async ({ page }) => {
    await page.goto("/projets")
    const main = page.getByRole("main")
    await expect(main.getByRole("heading", { level: 3, name: /SteriBOP/ })).toBeVisible()
    await expect(main.getByRole("heading", { level: 3, name: /^IQON/ })).toBeVisible()
    await expect(main.getByRole("heading", { level: 3, name: "Docta-nm" })).toBeVisible()
    await expect(main.getByText("LMS Monorepo")).toHaveCount(0)
  })

  test("about page carries the credentials recruiters search for", async ({ page }) => {
    await page.goto("/a-propos")
    const main = page.getByRole("main")
    for (const term of ["SKEMA", "RNCP", "AMOA", "recette", "comité de pilotage", "IQON"]) {
      await expect(main, term).toContainText(term)
    }
  })

  test("the CV is one click away from home, about and contact", async ({ page }) => {
    for (const path of ["/", "/a-propos", "/contact"]) {
      await page.goto(path)
      const link = page.getByRole("link", { name: /CV/ })
      await expect(link, path).toHaveAttribute("href", /^https:\/\/drive\.google\.com\/file\/d\//)
      await expect(link, path).toHaveAttribute("target", "_blank")
      await expect(link, path).toHaveAttribute("rel", /noopener/)
    }
  })

  test("IQON has no live link while the platform is not public", async ({ page }) => {
    await page.goto("/projets")
    const card = page
      .getByRole("article")
      .filter({ has: page.getByRole("heading", { name: "IQON" }) })
    await expect(card).toHaveCount(1)
    await expect(card.getByRole("link", { name: /Live/ })).toHaveCount(0)
    await expect(page.locator('a[href*="iqon-ia.com"]')).toHaveCount(0)
  })

  test("the AI adoption case study is reachable from its achievement", async ({ page }) => {
    await page.goto("/projets")
    await page.getByRole("link", { name: /étude de cas/i }).click()
    await expect(page).toHaveURL(/\/projets\/adoption-ia$/)
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible()
    for (const section of [
      "Le contexte",
      "Les options étudiées",
      "Le démonstrateur",
      "La décision",
    ]) {
      await expect(page.getByRole("heading", { level: 2, name: section })).toBeVisible()
    }
    await expect(page.locator('a[href="https://github.com/antikkorps/ownGPT"]')).toBeVisible()
    await expect(page.locator('a[href="/blog/souverainete-ia-litellm"]').first()).toBeVisible()
  })

  test("client websites sit in a collapsed section below products", async ({ page }) => {
    await page.goto("/projets")
    const sections = await page.getByRole("heading", { level: 2 }).allTextContents()
    expect(sections.slice(0, 2)).toEqual(["Réalisations", "Produits et outils"])
    const products = page.locator("section", {
      has: page.getByRole("heading", { level: 2, name: "Produits et outils" }),
    })
    await expect(products.getByRole("article")).toHaveCount(8)

    const websites = page.locator("details")
    await expect(websites).not.toHaveAttribute("open", "")
    const kokosphere = page.getByRole("heading", { level: 3, name: "La Kokosphere" })
    await expect(kokosphere).toBeHidden()
    await page.getByRole("heading", { level: 2, name: "Sites web" }).click()
    await expect(websites).toHaveAttribute("open", "")
    await expect(kokosphere).toBeVisible()
    await expect(websites.getByRole("article")).toHaveCount(10)
  })
})
