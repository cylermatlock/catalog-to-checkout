import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { products } from "@/data/products";
import { productImages } from "@/data/productImages";
import { productDetails } from "@/data/productDetails";
import photo from "@/assets/products/armedica/amba234.jpg.asset.json";

describe("Requested Armedica AM BA234 table", () => {
  it("lists AM BA234 exactly once as item 1071", () => {
    const m = products.filter((p) => p.sku === "AM BA234");
    expect(m).toHaveLength(1);
    expect(m[0]?.id).toBe("1071");
    expect(m[0]?.description).toContain("Load capacity: 500 lbs");
  });
  it("has a photo, details page and repo photo copy", () => {
    expect(productImages["1071"]).toBe(photo.url);
    expect(productDetails["1071"]?.gallery[0]?.src).toBe(photo.url);
    expect(fs.statSync(`public/catalog-assets/${photo.asset_id}/${photo.original_filename}`).size).toBe(photo.size);
  });
});
