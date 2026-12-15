import { render, screen } from "@testing-library/react"
import { MemoryRouter } from "react-router"
import { describe, expect, it } from "vitest"
import { AchievementCard } from "./AchievementCard"

const achievement = {
  title: "POC pour arbitrer",
  context: "Industrie",
  period: "2025",
  problem: "Choisir entre acheter et construire.",
  role: "Pilotage du POC.",
  stakeholders: "Direction, utilisateurs métier.",
  result: "POC livré en 3 semaines.",
}

describe("AchievementCard", () => {
  it("renders the title as a heading inside an article", () => {
    render(<AchievementCard achievement={achievement} />)
    expect(screen.getByRole("article")).toContainElement(
      screen.getByRole("heading", { level: 3, name: "POC pour arbitrer" })
    )
  })

  it("labels each part of the case as a description term", () => {
    render(<AchievementCard achievement={achievement} />)
    const terms = screen.getAllByRole("term").map((t) => t.textContent)
    expect(terms).toEqual(["Problème", "Rôle", "Parties prenantes", "Résultat"])
    expect(screen.getByText("POC livré en 3 semaines.")).toBeInTheDocument()
  })

  it("shows context and period above the title", () => {
    render(<AchievementCard achievement={achievement} />)
    expect(screen.getByText("Industrie · 2025")).toBeInTheDocument()
  })

  it("links to the case study when there is one", () => {
    render(
      <MemoryRouter>
        <AchievementCard achievement={{ ...achievement, caseStudy: "/projets/poc" }} />
      </MemoryRouter>
    )
    expect(screen.getByRole("link", { name: /étude de cas/i })).toHaveAttribute(
      "href",
      "/projets/poc"
    )
  })

  it("has no link without a case study", () => {
    render(<AchievementCard achievement={achievement} />)
    expect(screen.queryByRole("link")).toBeNull()
  })
})
