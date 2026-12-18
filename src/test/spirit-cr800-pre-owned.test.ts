import { describe, expect, it } from "vitest";
import fs from "node:fs";
import { products } from "@/data/products";
import { productImages } from "@/data/productImages";

describe("Pre-owned Spirit CR800", () => {
  it("lists U-SFP CR800 once as numeric item 1090", () => {
    const matches = products.filter((product) => product.sku === "U-SFP CR800");
    expect(matches).toHaveLength(1);
    expect(matches[0]?.id).toBe("1090");
    expect(matches[0]?.name).toBe("Pre-owned Spirit CR800 Recumbent Bike");
    expect(matches[0]?.condition).toBe("pre-owned");
    expect(matches[0]?.bsw).not.toBe(true);
  });

  it("uses the cleaned uploaded photo", () => {
    const image = productImages["1090"];
    expect(image).toBe("/assets/products/used/U-SFP-CR800.jpg");
    const photo = fs.readFileSync(`public${image}`);
    expect(photo.subarray(0, 2).toString("hex")).toBe("ffd8");
    expect(photo.length).toBeGreaterThan(10_000);
  });
});
