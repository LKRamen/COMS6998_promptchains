import { expect, it } from "vitest";
import { publishedStyles } from "../lib/published-styles";
it("counts distinct creators per style and sums likes rather than net votes", () => {
  expect(publishedStyles([])).toEqual([]);
  expect(publishedStyles([
    { style: "Dry", username: "sam", upvotes: 0 },
    { style: "Dry", username: "sam", upvotes: 3 },
    { style: "Dry", username: "kim", upvotes: 2 },
  ])).toEqual([{style: "Dry", creators: 2, posts: 3, likes: 5}]);
});
