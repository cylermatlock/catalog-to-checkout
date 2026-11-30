import { describe, expect, it } from "vitest";
import { products } from "@/data/products";

// Items from BSW estimates 2300, 2330 and 2336 belong on the BSW Only list.
const estimateIds = "700 125 149 148 1011 626 802 122 101 480 488 90 808 531 96 89 494 891 419 806 88 1025 859 1044 890 1036 1019 345".split(" ");

describe("BSW estimate items", () => {
  it.each(estimateIds)("item %s is on the BSW list", (id) => {
    expect(products.find((p) => p.id === id)?.bsw).toBe(true);
  });
});
