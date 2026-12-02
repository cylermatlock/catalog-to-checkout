import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { products } from "@/data/products";
import { productImages } from "@/data/productImages";
import { productDetails } from "@/data/productDetails";
import cuffPhoto from "@/assets/products/fab/16-1949.jpg.asset.json";
import monofilamentPhoto from "@/assets/products/fab/12-1662.jpg.asset.json";

describe("Requested FAB diagnostic products", () => {
  it("lists FAB 16-1949 exactly once as the adult black LINE2design cuff", () => {
    const matches = products.filter((product) => product.sku === "FAB 16-1949");
    expect(matches).toHaveLength(1);
    expect(matches[0]?.id).toBe("1072");
    expect(matches[0]?.name).toBe("LINE2design Aneroid Sphygmomanometer — Adult, Black");
    expect(matches[0]?.bsw).not.toBe(true);
  });

  it("lists FAB 12-1662 exactly once with all five hand evaluator sizes", () => {
    const matches = products.filter((product) => product.sku === "FAB 12-1662");
    expect(matches).toHaveLength(1);
    expect(matches[0]?.id).toBe("1073");
    expect(matches[0]?.description).toContain("Evaluator sizes: 2.83, 3.61, 4.31, 4.56 and 6.65");
    expect(matches[0]?.bsw).not.toBe(true);
  });

  it.each([
    ["1072", cuffPhoto],
    ["1073", monofilamentPhoto],
  ])("gives item %s a working photo, details page and repository photo copy", (id, photo) => {
    expect(productImages[id]).toBe(photo.url);
    expect(productDetails[id]?.gallery[0]?.src).toBe(photo.url);
    const mirror = `public/catalog-assets/${photo.asset_id}/${photo.original_filename}`;
    expect(fs.statSync(mirror).size).toBe(photo.size);
    expect(fs.readFileSync(mirror).subarray(0, 3).toString("hex")).toBe("ffd8ff");
  });
});
