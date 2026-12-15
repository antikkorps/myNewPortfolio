import { describe, expect, it } from "vitest"
import { pickFeatured } from "./featured"

const post = (slug: string, featured = false) => ({ slug, featured })

describe("pickFeatured", () => {
  it("keeps only featured posts, in the given order", () => {
    const posts = [post("a"), post("b", true), post("c", true), post("d", true)]
    expect(pickFeatured(posts, 2).map((p) => p.slug)).toEqual(["b", "c"])
  })

  it("tops up with the most recent non-featured posts", () => {
    const posts = [post("a"), post("b", true), post("c")]
    expect(pickFeatured(posts, 3).map((p) => p.slug)).toEqual(["b", "a", "c"])
  })

  it("falls back to the latest posts when none is featured", () => {
    const posts = [post("a"), post("b"), post("c")]
    expect(pickFeatured(posts, 2).map((p) => p.slug)).toEqual(["a", "b"])
  })

  it("returns fewer when there are not enough posts", () => {
    expect(pickFeatured([post("a", true)], 3).map((p) => p.slug)).toEqual(["a"])
  })
})
