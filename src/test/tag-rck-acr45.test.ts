import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import { productDetails } from "@/data/productDetails";
import { productImages } from "@/data/productImages";
import { getBrand } from "@/lib/brand";

const product = products.find((item) => item.id === "1074");

describe("TAG Fitness Large Storage Unit", () => {
  it("lists item 1074 with the exact requested SKU once", () => {
    const matches = products.filter((item) => item.sku === "FS TGF-RCK-ACR45");
    expect(matches).toHaveLength(1);
    expect(matches[0]?.id).toBe("1074");
  });

  it("states on the card and details page that accessories are not included", () => {
    expect(product?.description).toContain("Accessories not included — sold separately");
    expect(productDetails["1074"]?.highlights).toContain("Accessories not included — sold separately");
    const ordering = productDetails["1074"]?.specGroups
      .flatMap((group) => group.rows)
      .find((row) => row.label === "Included");
    expect(ordering?.value).toBe("Large Storage Unit only; accessories sold separately");
  });

  it("uses TAG Fitness branding and is not marked BSW Only", () => {
    expect(product && getBrand(product)).toBe("TAG Fitness");
    expect(product?.bsw).not.toBe(true);
  });

  it("has an empty-rack photo and mirrored JPEG for quote tools", () => {
    expect(productImages["1074"]).toBeTruthy();
    const catalog = JSON.parse(readFileSync(resolve("public/catalog.json"), "utf8")) as {
      products: { id: string; image: string }[];
    };
    const image = catalog.products.find((item) => item.id === "1074")?.image;
    expect(image).toMatch(/^\/catalog-assets\//);
    if (!image) throw new Error("Missing TAG Fitness storage-unit photo");
    const photo = resolve("public", image.slice(1));
    expect(existsSync(photo)).toBe(true);
    expect(readFileSync(photo).subarray(0, 2).toString("hex")).toBe("ffd8");
  });
});
