import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { products } from "@/data/products";
import { productImages } from "@/data/productImages";
import { productDetails } from "@/data/productDetails";
import photo from "@/assets/products/tko/tko-284wa-1.jpg.asset.json";

describe("TKO 284WA wall mount bracket", () => {
  it("is listed once as item 1076, not BSW", () => {
    const m = products.filter((p) => p.sku === "TKO 284WA");
    expect(m.map((p) => p.id)).toEqual(["1076"]);
    expect(m[0]?.bsw).toBeFalsy();
  });
  it("has photo, details page and repo photo copy", () => {
    expect(productImages["1076"]).toBe(photo.url);
    expect(productDetails["1076"]?.gallery).toHaveLength(2);
    expect(fs.statSync(`public/catalog-assets/${photo.asset_id}/${photo.original_filename}`).size).toBe(photo.size);
  });
});
