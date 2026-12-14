import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { productImages } from "@/data/productImages";

describe("Ader vinyl kettlebells", () => {
  it.each([5, 8, 10, 12, 15, 18, 20, 25, 30, 35, 40, 45, 50])("lists ASG 112-0##V once for %s lb", (w) => {
    const sku = `ASG 112-${String(w).padStart(3, "0")}V`;
    const matches = products.filter((p) => p.sku === sku);
    expect(matches).toHaveLength(1);
    expect(matches[0].name).toContain(`${w} lb`);
    expect(productImages[matches[0].id]).toBeTruthy();
    expect(matches[0].bsw).toBeFalsy();
  });
});
