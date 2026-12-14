import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { products } from "@/data/products";
import { productImages } from "@/data/productImages";
import { productDetails } from "@/data/productDetails";
import photo from "@/assets/products/armedica/am368.jpg.asset.json";

describe("Requested Armedica AM 368 table", () => {
  it("lists AM 368 once as item 1075 and never the powered-backrest PB model", () => {
    expect(products.filter((p) => p.sku === "AM 368").map((p) => p.id)).toEqual(["1075"]);
    expect(products.some((p) => /368\s*-?PB/i.test(p.sku))).toBe(false);
  });
  it("has a photo, details page and repo photo copy", () => {
    expect(productImages["1075"]).toBe(photo.url);
    expect(productDetails["1075"]?.gallery[0]?.src).toBe(photo.url);
    expect(fs.statSync(`public/catalog-assets/${photo.asset_id}/${photo.original_filename}`).size).toBe(photo.size);
  });
});
